#!/bin/bash
mkdir -p spring-backend/eureka-server/src/main/java/com/example/eureka
mkdir -p spring-backend/eureka-server/src/main/resources
mkdir -p spring-backend/api-gateway/src/main/java/com/example/gateway
mkdir -p spring-backend/api-gateway/src/main/resources
mkdir -p spring-backend/question-service/src/main/java/com/example/question/{controller,service,repository,model}
mkdir -p spring-backend/question-service/src/main/resources
mkdir -p spring-backend/submission-service/src/main/java/com/example/submission/{controller,listener,config,model}
mkdir -p spring-backend/submission-service/src/main/resources
mkdir -p spring-backend/evaluation-service/src/main/java/com/example/evaluation/{controller,service,client,model,repository}
mkdir -p spring-backend/evaluation-service/src/main/resources

# ==========================================
# PHASE 1: Eureka Server
# ==========================================
cat << 'EOF' > spring-backend/eureka-server/pom.xml
<project>
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.example</groupId>
    <artifactId>eureka-server</artifactId>
    <version>1.0.0</version>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.1.5</version>
    </parent>
    <dependencies>
        <dependency>
            <groupId>org.springframework.cloud</groupId>
            <artifactId>spring-cloud-starter-netflix-eureka-server</artifactId>
        </dependency>
    </dependencies>
    <dependencyManagement>
        <dependencies>
            <dependency>
                <groupId>org.springframework.cloud</groupId>
                <artifactId>spring-cloud-dependencies</artifactId>
                <version>2022.0.4</version>
                <type>pom</type>
                <scope>import</scope>
            </dependency>
        </dependencies>
    </dependencyManagement>
</project>
EOF

cat << 'EOF' > spring-backend/eureka-server/src/main/resources/application.yml
server:
  port: 8761
eureka:
  client:
    register-with-eureka: false
    fetch-registry: false
EOF

cat << 'EOF' > spring-backend/eureka-server/src/main/java/com/example/eureka/EurekaServerApplication.java
package com.example.eureka;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}
EOF

# ==========================================
# PHASE 1: API Gateway
# ==========================================
cat << 'EOF' > spring-backend/api-gateway/pom.xml
<project>
    <modelVersion>4.0.0</modelVersion>
    <groupId>com.example</groupId>
    <artifactId>api-gateway</artifactId>
    <version>1.0.0</version>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.1.5</version>
    </parent>
    <dependencies>
        <dependency>
            <groupId>org.springframework.cloud</groupId>
            <artifactId>spring-cloud-starter-gateway</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.cloud</groupId>
            <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
        </dependency>
    </dependencies>
    <dependencyManagement>
        <dependencies>
            <dependency>
                <groupId>org.springframework.cloud</groupId>
                <artifactId>spring-cloud-dependencies</artifactId>
                <version>2022.0.4</version>
                <type>pom</type>
                <scope>import</scope>
            </dependency>
        </dependencies>
    </dependencyManagement>
</project>
EOF

cat << 'EOF' > spring-backend/api-gateway/src/main/resources/application.yml
server:
  port: 8080
spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      routes:
        - id: question-service
          uri: lb://QUESTION-SERVICE
          predicates:
            - Path=/api/questions/**
        - id: submission-service
          uri: lb://SUBMISSION-SERVICE
          predicates:
            - Path=/api/submissions/**
        - id: evaluation-service
          uri: lb://EVALUATION-SERVICE
          predicates:
            - Path=/api/evaluations/**
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
EOF

cat << 'EOF' > spring-backend/api-gateway/src/main/java/com/example/gateway/ApiGatewayApplication.java
package com.example.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ApiGatewayApplication {
    public static void main(String[] args) {
        SpringApplication.run(ApiGatewayApplication.class, args);
    }
}
EOF

# ==========================================
# PHASE 2: Question Bank Service
# ==========================================
cat << 'EOF' > spring-backend/question-service/pom.xml
<project>
    <modelVersion>4.0.0</modelVersion>
    <artifactId>question-service</artifactId>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.1.5</version>
    </parent>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-mongodb</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.cloud</groupId>
            <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
        </dependency>
    </dependencies>
    <dependencyManagement>
        <dependencies>
            <dependency>
                <groupId>org.springframework.cloud</groupId>
                <artifactId>spring-cloud-dependencies</artifactId>
                <version>2022.0.4</version>
                <type>pom</type>
                <scope>import</scope>
            </dependency>
        </dependencies>
    </dependencyManagement>
</project>
EOF

cat << 'EOF' > spring-backend/question-service/src/main/resources/application.yml
server:
  port: 8081
spring:
  application:
    name: question-service
  data:
    mongodb:
      uri: mongodb://localhost:27017/questions_db
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
EOF

cat << 'EOF' > spring-backend/question-service/src/main/java/com/example/question/model/Question.java
package com.example.question.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "questions")
public class Question {
    @Id
    private String id;
    private String title;
    private String description;
    private String difficulty;
    private String methodSignature;
    private List<TestCase> testCases;
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
    public String getMethodSignature() { return methodSignature; }
    public void setMethodSignature(String methodSignature) { this.methodSignature = methodSignature; }
    public List<TestCase> getTestCases() { return testCases; }
    public void setTestCases(List<TestCase> testCases) { this.testCases = testCases; }
}
EOF

cat << 'EOF' > spring-backend/question-service/src/main/java/com/example/question/model/TestCase.java
package com.example.question.model;

public class TestCase {
    private String input;
    private String expectedOutput;
    private boolean isHidden;
    private int points;

    // Getters and Setters
    public String getInput() { return input; }
    public void setInput(String input) { this.input = input; }
    public String getExpectedOutput() { return expectedOutput; }
    public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }
    public boolean isHidden() { return isHidden; }
    public void setHidden(boolean hidden) { isHidden = hidden; }
    public int getPoints() { return points; }
    public void setPoints(int points) { this.points = points; }
}
EOF

# ==========================================
# PHASE 3: Submission Service
# ==========================================
cat << 'EOF' > spring-backend/submission-service/src/main/resources/application.yml
server:
  port: 8082
spring:
  application:
    name: submission-service
  kafka:
    bootstrap-servers: localhost:9092
    
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
EOF

cat << 'EOF' > spring-backend/submission-service/src/main/java/com/example/submission/listener/CodeExecutionListener.java
package com.example.submission.listener;

import com.example.submission.model.SubmissionPayload;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;
import com.github.dockerjava.api.DockerClient;
import com.github.dockerjava.core.DockerClientBuilder;

@Component
public class CodeExecutionListener {

    @KafkaListener(topics = "code_submissions", groupId = "submission-group")
    public void handleSubmission(SubmissionPayload payload) {
        System.out.println("Received submission for user: " + payload.getUserId());
        
        // Pseudo-code for Docker execution:
        // DockerClient dockerClient = DockerClientBuilder.getInstance().build();
        // CreateContainerResponse container = dockerClient.createContainerCmd("openjdk:17-alpine")
        //     .withCmd("java", "-version")
        //     .withNetworkDisabled(true)
        //     .exec();
        // dockerClient.startContainerCmd(container.getId()).exec();
        // ... capture output, handle timeouts, kill and remove container
        // Send raw output to Evaluation Service via Kafka or REST
    }
}
EOF

# ==========================================
# PHASE 4: Evaluation Service
# ==========================================
cat << 'EOF' > spring-backend/evaluation-service/src/main/resources/application.yml
server:
  port: 8083
spring:
  application:
    name: evaluation-service
  datasource:
    url: jdbc:postgresql://localhost:5432/submissions_db
    username: postgres
    password: password
  jpa:
    hibernate:
      ddl-auto: update
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/
EOF

cat << 'EOF' > spring-backend/evaluation-service/src/main/java/com/example/evaluation/client/QuestionClient.java
package com.example.evaluation.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "question-service")
public interface QuestionClient {
    
    @GetMapping("/api/questions/{id}/testcases")
    Object getHiddenTestCases(@PathVariable("id") String questionId);
}
EOF

echo "Java Spring Boot scaffolding complete."
