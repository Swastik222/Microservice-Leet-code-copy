import fs from 'fs/promises';
import path from 'path';
import { exec } from 'child_process';
import util from 'util';
import crypto from 'crypto';

const execAsync = util.promisify(exec);

const MAIN_JAVA = `
import com.google.gson.Gson;
import com.google.gson.JsonArray;
import java.lang.reflect.Method;
import java.lang.reflect.Type;
import java.nio.file.Files;
import java.nio.file.Paths;

public class Main {
    public static void main(String[] args) {
        try {
            String funcName = args[0];
            String filePath = args[1];
            String jsonInputs = new String(Files.readAllBytes(Paths.get(filePath)));
            
            Gson gson = new Gson();
            JsonArray inputArr = gson.fromJson(jsonInputs, JsonArray.class);
            
            Class<?> clazz = Class.forName("Solution");
            Object instance = clazz.getDeclaredConstructor().newInstance();
            
            Method targetMethod = null;
            for (Method m : clazz.getDeclaredMethods()) {
                if (m.getName().equals(funcName)) {
                    targetMethod = m;
                    break;
                }
            }
            
            if (targetMethod == null) {
                System.err.println("Method " + funcName + " not found!");
                System.exit(1);
            }
            
            Type[] paramTypes = targetMethod.getGenericParameterTypes();
            Object[] invokeArgs = new Object[paramTypes.length];
            
            for (int i = 0; i < paramTypes.length; i++) {
                invokeArgs[i] = gson.fromJson(inputArr.get(i), paramTypes[i]);
            }
            
            Object result = targetMethod.invoke(instance, invokeArgs);
            System.out.print(gson.toJson(result));
        } catch (Exception e) {
            e.printStackTrace();
            System.exit(1);
        }
    }
}
`;

export async function evaluateJava(sourceCode: string, funcName: string, testCases: any[]) {
    const runId = crypto.randomBytes(8).toString('hex');
    const tmpDir = path.join(process.cwd(), '.tmp_java_' + runId);
    await fs.mkdir(tmpDir, { recursive: true });
    
    try {
        await fs.writeFile(path.join(tmpDir, 'Solution.java'), sourceCode);
        await fs.writeFile(path.join(tmpDir, 'Main.java'), MAIN_JAVA);
        
        const gsonPath = path.join(process.cwd(), 'gson.jar');
        const cp = '.;' + gsonPath;
        
        try {
            await execAsync(`javac -cp "${cp}" Solution.java Main.java`, { cwd: tmpDir, timeout: 5000 });
        } catch (compileErr: any) {
            return {
                score: 0,
                status: "COMPILATION_ERROR",
                earnedPoints: 0,
                totalPoints: testCases.reduce((sum, tc) => sum + tc.points, 0),
                details: [{
                    input: "N/A",
                    expected: "N/A",
                    actual: "",
                    error: compileErr.stderr || compileErr.message,
                    passed: false,
                    isHidden: false
                }]
            };
        }
        
        let results = [];
        let totalPoints = 0;
        let earnedPoints = 0;
        let overallStatus = "ACCEPTED";
        
        for (const tc of testCases) {
            totalPoints += tc.points;
            let actualOutput = "";
            let passed = false;
            let errorMsg = null;
            
            try {
                await fs.writeFile(path.join(tmpDir, 'input.json'), tc.input);
                const { stdout, stderr } = await execAsync(`java -cp "${cp}" Main ${funcName} input.json`, { cwd: tmpDir, timeout: 2000 });
                actualOutput = stdout.trim();
                
                // Compare ignoring spaces and newlines if possible, but exact match usually works for JSON arrays
                const isCorrect = actualOutput === tc.expectedOutput || actualOutput === tc.expectedOutput.replace(/"/g, "'");
                
                if (isCorrect) {
                    passed = true;
                    earnedPoints += tc.points;
                } else {
                    if (overallStatus === "ACCEPTED") overallStatus = "WRONG_ANSWER";
                }
            } catch (err: any) {
                errorMsg = err.stderr || err.message;
                if (overallStatus === "ACCEPTED" || overallStatus === "WRONG_ANSWER") {
                    if (err.killed || err.message.includes('timeout')) {
                        overallStatus = "TIME_LIMIT_EXCEEDED";
                    } else {
                        overallStatus = "RUNTIME_ERROR";
                    }
                }
            }
            
            results.push({
                input: tc.input,
                expected: tc.expectedOutput,
                actual: passed ? tc.expectedOutput : actualOutput,
                error: errorMsg,
                passed,
                isHidden: tc.isHidden
            });
        }
        
        if (earnedPoints > 0 && earnedPoints < totalPoints && overallStatus !== "ACCEPTED") {
            overallStatus = "PARTIAL";
        }
        
        return {
            score: Math.round((earnedPoints / totalPoints) * 100),
            status: overallStatus,
            earnedPoints,
            totalPoints,
            details: results.map(r => r.isHidden ? { passed: r.passed, isHidden: true } : r)
        };
        
    } finally {
        try {
            await fs.rm(tmpDir, { recursive: true, force: true, maxRetries: 3, retryDelay: 100 });
        } catch (e) {
            console.warn("Failed to remove temp dir", tmpDir, e);
        }
    }
}
