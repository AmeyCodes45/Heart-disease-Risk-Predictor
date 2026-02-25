package com.heartdisease.controller;

import com.heartdisease.service.DoctorService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @GetMapping("/doctors/{city}")
    public ResponseEntity<List<Map<String, Object>>> getDoctorsByCity(@PathVariable("city") String city) {
        List<Map<String, Object>> doctors = doctorService.getDoctorsByCity(city);
        return ResponseEntity.ok(doctors);
    }
}
