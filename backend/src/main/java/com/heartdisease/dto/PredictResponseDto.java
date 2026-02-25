package com.heartdisease.dto;

import lombok.Data;
import java.util.Map;

@Data
public class PredictResponseDto {
    private String assessmentId;
    private String fullName;
    private String phone;
    private LocationDto location;
    private String timestamp;
    private Map<String, Object> inputFeatures;
    private double riskProbability;
    private String riskLevel;
    private String shapPlotBase64;
}
