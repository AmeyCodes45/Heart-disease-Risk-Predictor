package com.heartdisease.repository;

import com.google.firebase.database.DatabaseReference;
import com.google.firebase.database.FirebaseDatabase;
import org.springframework.stereotype.Repository;

import java.util.Map;
import java.util.UUID;

@Repository
public class AssessmentRepository {

    public String save(String uid, Map<String, Object> data) {
        String assessmentId = UUID.randomUUID().toString();
        DatabaseReference ref = FirebaseDatabase.getInstance()
                .getReference("assessments/" + uid + "/" + assessmentId);
        ref.setValueAsync(data);
        return assessmentId;
    }

    public void findByUid(String uid) {
        // Future: read assessments from RTDB
    }
}
