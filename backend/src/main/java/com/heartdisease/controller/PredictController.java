package com.heartdisease.controller;

import com.heartdisease.dto.PredictRequestDto;
import com.heartdisease.dto.PredictResponseDto;
import com.heartdisease.security.UserContext;
import com.heartdisease.service.AssessmentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class PredictController {

    private final AssessmentService assessmentService;

    public PredictController(AssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }

    @PostMapping("/predict")
    public ResponseEntity<PredictResponseDto> predict(@Valid @RequestBody PredictRequestDto request) {
        String uid = UserContext.getUid();
        PredictResponseDto response = assessmentService.processAssessment(uid, request);
        return ResponseEntity.ok(response);
    }
}
