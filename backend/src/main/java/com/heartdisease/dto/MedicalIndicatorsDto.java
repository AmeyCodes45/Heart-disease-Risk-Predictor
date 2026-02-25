package com.heartdisease.dto;

import lombok.Data;

@Data
public class MedicalIndicatorsDto {
    private double cholesterol;
    private double glucose;
    private int chestPainType;
    private int restingEcg;
    private int stSlope;
    private double oldpeak;
    private int exerciseAngina;
    private int numberOfMajorVessels;
    private int thalassemia;
    private double maxHeartRateAchieved;
    private int fastingBloodSugar;
}
