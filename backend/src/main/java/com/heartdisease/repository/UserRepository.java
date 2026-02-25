package com.heartdisease.repository;

import com.google.firebase.database.DatabaseReference;
import com.google.firebase.database.FirebaseDatabase;
import org.springframework.stereotype.Repository;

import java.util.Map;

@Repository
public class UserRepository {

    /**
     * Uses sanitized phone number as the stable userId so the same person
     * always gets the same key and all their assessments are grouped together.
     */
    public String save(com.heartdisease.dto.CreateUserRequestDto dto) {
        // Sanitize phone → strip everything except digits
        String userId = dto.getPhoneNumber().replaceAll("[^0-9]", "");
        if (userId.isBlank()) {
            throw new IllegalArgumentException("Phone number must contain digits");
        }

        // Store full user profile (idempotent overwrite is fine)
        Map<String, Object> data = new java.util.HashMap<>();
        data.put("fullName", dto.getFullName());
        data.put("phoneNumber", dto.getPhoneNumber());
        data.put("location", dto.getLocation());
        data.put("updatedAt", java.time.Instant.now().toString());

        DatabaseReference ref = FirebaseDatabase.getInstance()
                .getReference("users/" + userId);
        ref.setValueAsync(data);

        return userId;
    }
}
