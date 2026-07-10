import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import vm from "vm";
import { evaluateJava } from "./javaEvaluator.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ==============================================================
  // MICROSERVICE SIMULATION (Node.js Alternative)
  // Since the AI Studio sandbox runs a Node.js container instead of 
  // Docker-in-Docker with Java, we implement the requested 
  // microservice architecture logic (Question Bank, Submission Engine, 
  // Evaluation) within this robust Express backend. 
  // The Java Spring Boot code is generated in the /spring-backend folder.
  // ==============================================================

  // --- QUESTION BANK SERVICE (Phase 2) ---
  const fs = await import("fs/promises");
  const questionsPath = path.join(process.cwd(), "questions.json");
  let questions: any[] = [];
  try {
    const data = await fs.readFile(questionsPath, "utf-8");
    questions = JSON.parse(data);
  } catch (err) {
    console.error("Failed to load questions.json", err);
  }

  app.get("/api/questions", (req, res) => {
    // Strip hidden test cases before sending to frontend
    const publicQuestions = questions.map(q => ({
      ...q,
      testCases: q.testCases.filter(tc => !tc.isHidden)
    }));
    res.json(publicQuestions);
  });

  app.get("/api/questions/:id", (req, res) => {
    const q = questions.find(q => q.id === req.params.id);
    if (!q) return res.status(404).json({ error: "Not found" });
    res.json({
      ...q,
      testCases: q.testCases.filter(tc => !tc.isHidden)
    });
  });

  // --- SUBMISSION & EVALUATION SERVICE (Phase 3 & 4) ---
  // In the Java version, this uses RabbitMQ + Docker Java API.
  // Here, we use Node.js isolated VM contexts with strict timeouts.
  app.post("/api/submissions", async (req, res) => {
    const { questionId, userId, language, sourceCode } = req.body;
    
    const question = questions.find(q => q.id === questionId);
    if (!question) {
      return res.status(404).json({ status: "ERROR", message: "Question not found" });
    }

    if (language === 'java') {
      const funcMatch = question.methodSignature.match(/function\s+([a-zA-Z0-9_]+)/);
      const funcName = funcMatch ? funcMatch[1] : "solve";
      try {
        const javaResult = await evaluateJava(sourceCode, funcName, question.testCases);
        return res.json({
          userId,
          questionId,
          score: javaResult.score,
          status: javaResult.status,
          earnedPoints: javaResult.earnedPoints,
          totalPoints: javaResult.totalPoints,
          details: javaResult.details
        });
      } catch (err: any) {
        return res.json({
          userId,
          questionId,
          score: 0,
          status: "RUNTIME_ERROR",
          earnedPoints: 0,
          totalPoints: 100,
          details: [{ error: "Internal evaluation error: " + err.message }]
        });
      }
    }

    let totalPoints = 0;
    let earnedPoints = 0;
    let results = [];
    let overallStatus = "ACCEPTED";

    for (const tc of question.testCases) {
      totalPoints += tc.points;
      
      try {
        // Create an isolated sandbox environment
        const sandbox = { console: { log: () => {} } };
        vm.createContext(sandbox);

        // Extract the function name from the signature
        const funcMatch = question.methodSignature.match(/function\s+([a-zA-Z0-9_]+)/);
        const funcName = funcMatch ? funcMatch[1] : "solve";

        // Append execution call to the user's code
        const executableCode = `${sourceCode}\n\nJSON.stringify(${funcName}(...${tc.input}));`;
        
        const script = new vm.Script(executableCode);
        
        // Enforce Phase 3 strict timeout (2 seconds)
        const rawOutput = script.runInContext(sandbox, { timeout: 2000 });
        const outputStr = String(rawOutput).replace(/"/g, "'"); // Normalize string format
        
        const isCorrect = outputStr === tc.expectedOutput || rawOutput === tc.expectedOutput;

        if (isCorrect) {
          earnedPoints += tc.points;
        } else {
          if (overallStatus === "ACCEPTED") overallStatus = "WRONG_ANSWER";
        }

        results.push({
          input: tc.input,
          expected: tc.expectedOutput,
          actual: outputStr,
          passed: isCorrect,
          isHidden: tc.isHidden
        });

      } catch (err: any) {
        if (overallStatus === "ACCEPTED" || overallStatus === "WRONG_ANSWER") {
          if (err.message.includes("execution timed out")) {
            overallStatus = "TIME_LIMIT_EXCEEDED";
          } else {
            overallStatus = "RUNTIME_ERROR";
          }
        }
        results.push({
          input: tc.input,
          expected: tc.expectedOutput,
          error: err.message,
          passed: false,
          isHidden: tc.isHidden
        });
      }
    }

    if (earnedPoints > 0 && earnedPoints < totalPoints && overallStatus !== "ACCEPTED") {
      overallStatus = "PARTIAL"; // Phase 4 Partial Credit logic
    }

    const percentage = Math.round((earnedPoints / totalPoints) * 100);

    res.json({
      userId,
      questionId,
      score: percentage,
      status: overallStatus,
      earnedPoints,
      totalPoints,
      details: results.map(r => r.isHidden ? { passed: r.passed, isHidden: true } : r)
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
