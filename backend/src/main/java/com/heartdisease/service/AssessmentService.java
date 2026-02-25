package com.heartdisease.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.heartdisease.dto.*;
import com.heartdisease.repository.AssessmentRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

@Service
public class AssessmentService {

    private final MlService mlService;
    private final AssessmentRepository assessmentRepository;
    private final ObjectMapper objectMapper;

    public AssessmentService(MlService mlService,
            AssessmentRepository assessmentRepository,
            ObjectMapper objectMapper) {
        this.mlService = mlService;
        this.assessmentRepository = assessmentRepository;
        this.objectMapper = objectMapper;
    }

    public PredictResponseDto processAssessment(String uid, PredictRequestDto request) {
        MlPredictRequestDto mlRequest = buildMlRequest(request);
        MlPredictResponseDto mlResponse = mlService.predict(mlRequest);

        String timestamp = Instant.now().toString();

        Map<String, Object> firestoreData = buildFirestoreDocument(request, mlResponse, timestamp);

        String assessmentId = assessmentRepository.save(uid, firestoreData);

        return buildResponse(assessmentId, request, mlResponse, timestamp);
    }

    private MlPredictRequestDto buildMlRequest(PredictRequestDto request) {
        MlPredictRequestDto ml = new MlPredictRequestDto();
        ml.setAge(request.getPersonal().getAge());
        ml.setHeight(request.getBodyMetrics().getHeight());
        ml.setWeight(request.getBodyMetrics().getWeight());
        ml.setSystolic(request.getVitals().getSystolicBP());
        ml.setDiastolic(request.getVitals().getDiastolicBP());
        ml.setSex(request.getPersonal().getSex());
        ml.setCholesterol((int) Math.round(request.getMedicalIndicators().getCholesterol()));
        ml.setGlucose((int) Math.round(request.getMedicalIndicators().getGlucose()));
        ml.setSmoking(request.getLifestyle().getSmokingStatus());
        ml.setAlcohol(request.getLifestyle().getAlcoholConsumption());
        ml.setPhysical_activity(request.getLifestyle().getPhysicalActivityLevel());
        return ml;
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> buildFirestoreDocument(PredictRequestDto request,
            MlPredictResponseDto mlResponse,
            String timestamp) {
        Map<String, Object> doc = new HashMap<>();
        doc.put("fullName", request.getFullName());
        doc.put("phone", request.getPhone());
        doc.put("location", objectMapper.convertValue(request.getLocation(), Map.class));
        doc.put("timestamp", timestamp);
        doc.put("inputFeatures", buildInputFeaturesMap(request));
        doc.put("riskProbability", mlResponse.getProbability());
        doc.put("riskLevel", mlResponse.getRisk_level());
        doc.put("shapPlotBase64", mlResponse.getShap_plot_base64());
        return doc;
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> buildInputFeaturesMap(PredictRequestDto request) {
        Map<String, Object> features = new HashMap<>();
        features.put("personal", objectMapper.convertValue(request.getPersonal(), Map.class));
        features.put("bodyMetrics", objectMapper.convertValue(request.getBodyMetrics(), Map.class));
        features.put("vitals", objectMapper.convertValue(request.getVitals(), Map.class));
        features.put("medicalIndicators", objectMapper.convertValue(request.getMedicalIndicators(), Map.class));
        features.put("lifestyle", objectMapper.convertValue(request.getLifestyle(), Map.class));
        return features;
    }

    private PredictResponseDto buildResponse(String assessmentId,
            PredictRequestDto request,
            MlPredictResponseDto mlResponse,
            String timestamp) {
        PredictResponseDto response = new PredictResponseDto();
        response.setAssessmentId(assessmentId);
        response.setFullName(request.getFullName());
        response.setPhone(request.getPhone());
        response.setLocation(request.getLocation());
        response.setTimestamp(timestamp);
        response.setInputFeatures(buildInputFeaturesMap(request));
        response.setRiskProbability(mlResponse.getProbability());
        response.setRiskLevel(mlResponse.getRisk_level());
        response.setShapPlotBase64(mlResponse.getShap_plot_base64());
        return response;
    }
}
