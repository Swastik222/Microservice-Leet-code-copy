package com.example.evaluation.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "question-service")
public interface QuestionClient {
    
    @GetMapping("/api/questions/{id}/testcases")
    Object getHiddenTestCases(@PathVariable("id") String questionId);
}
