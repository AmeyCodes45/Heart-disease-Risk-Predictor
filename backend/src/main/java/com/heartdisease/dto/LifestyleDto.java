package com.heartdisease.dto;

import lombok.Data;

@Data
public class LifestyleDto {
    private int smokingStatus;
    private int physicalActivityLevel;
    private int alcoholConsumption;
    private int stressLevel;
    private int sleepHours;
    private int dietQuality;
}
