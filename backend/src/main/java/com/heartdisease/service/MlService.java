package com.heartdisease.service;

import com.heartdisease.dto.MlPredictRequestDto;
import com.heartdisease.dto.MlPredictResponseDto;
import com.heartdisease.exception.AppException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

@Service
public class MlService {

    private final RestTemplate restTemplate;
    private final String mlServiceUrl;

    public MlService(RestTemplate restTemplate,
                     @Value("${ml.service.url}") String mlServiceUrl) {
        this.restTemplate = restTemplate;
        this.mlServiceUrl = mlServiceUrl;
    }

    public MlPredictResponseDto predict(MlPredictRequestDto request) {
        String endpoint = mlServiceUrl + "/predict";
        try {
            MlPredictResponseDto response = restTemplate.postForObject(endpoint, request, MlPredictResponseDto.class);
            if (response == null) {
                throw new AppException(HttpStatus.BAD_GATEWAY, "Empty response from ML service");
            }
            return response;
        } catch (RestClientException ex) {
            throw new AppException(HttpStatus.BAD_GATEWAY, "ML service is unavailable: " + ex.getMessage());
        }
    }
}
