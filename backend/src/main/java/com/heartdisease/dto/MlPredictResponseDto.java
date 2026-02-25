package com.heartdisease.dto;

import lombok.Data;

@Data
public class MlPredictResponseDto {
    private double probability;
    private String risk_level;
    private String shap_plot_base64;
}
