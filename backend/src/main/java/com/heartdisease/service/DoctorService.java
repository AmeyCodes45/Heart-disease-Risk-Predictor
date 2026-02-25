package com.heartdisease.service;

import com.heartdisease.repository.DoctorRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;

    public DoctorService(DoctorRepository doctorRepository) {
        this.doctorRepository = doctorRepository;
    }

    public List<Map<String, Object>> getDoctorsByCity(String city) {
        return doctorRepository.findByCity(city);
    }
}
