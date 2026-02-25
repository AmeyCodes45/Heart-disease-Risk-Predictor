package com.heartdisease.dto;

import lombok.Data;

@Data
public class MlPredictRequestDto {
    private int age;
    private double height;
    private double weight;
    private double systolic;
    private double diastolic;
    private int sex;
    private int cholesterol;
    private int glucose;
    private int smoking;
    private int alcohol;
    private int physical_activity;
}
