package com.heartdisease.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PredictRequestDto {

    @NotBlank
    private String fullName;

    @NotBlank
    private String phone;

    @NotNull
    @Valid
    private LocationDto location;

    @NotNull
    @Valid
    private PersonalDto personal;

    @NotNull
    @Valid
    private BodyMetricsDto bodyMetrics;

    @NotNull
    @Valid
    private VitalsDto vitals;

    @NotNull
    @Valid
    private MedicalIndicatorsDto medicalIndicators;

    @NotNull
    @Valid
    private LifestyleDto lifestyle;
}
