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
