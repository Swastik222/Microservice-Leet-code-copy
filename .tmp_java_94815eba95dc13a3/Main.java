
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
