package com.heartdisease.repository;

import com.google.firebase.database.DataSnapshot;
import com.google.firebase.database.DatabaseError;
import com.google.firebase.database.DatabaseReference;
import com.google.firebase.database.FirebaseDatabase;
import com.google.firebase.database.ValueEventListener;
import com.heartdisease.exception.AppException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;

@Repository
public class DoctorRepository {

    private static final Logger log = LoggerFactory.getLogger(DoctorRepository.class);

    public List<Map<String, Object>> findByCity(String city) {
        String normalizedCity = city.trim().toLowerCase().replace(" ", "_");
        String path = "cities/" + normalizedCity + "/doctors";
        log.info("[DoctorRepository] Looking up Firebase path: {}", path);

        DatabaseReference ref;
        try {
            ref = FirebaseDatabase.getInstance().getReference(path);
        } catch (Exception e) {
            log.error("[DoctorRepository] Failed to get Firebase reference: {}", e.getMessage(), e);
            throw new AppException(HttpStatus.INTERNAL_SERVER_ERROR, "Firebase init error: " + e.getMessage());
        }

        List<Map<String, Object>> doctors = new ArrayList<>();
        AtomicReference<String> firebaseError = new AtomicReference<>();
        CountDownLatch latch = new CountDownLatch(1);

        ref.addListenerForSingleValueEvent(new ValueEventListener() {
            @Override
            public void onDataChange(DataSnapshot snapshot) {
                log.info("[DoctorRepository] Snapshot exists={} childCount={}", snapshot.exists(),
                        snapshot.getChildrenCount());
                try {
                    if (!snapshot.exists()) {
                        log.warn("[DoctorRepository] No data at path: {}", path);
                        latch.countDown();
                        return;
                    }
                    for (DataSnapshot child : snapshot.getChildren()) {
                        Map<String, Object> data = new HashMap<>();
                        data.put("id", child.getKey());
                        Object val = child.getValue();
                        log.debug("[DoctorRepository] child key={} valueType={}", child.getKey(),
                                val == null ? "null" : val.getClass().getSimpleName());
                        if (val instanceof Map<?, ?> map) {
                            map.forEach((k, v) -> data.put(k.toString(), v));
                        } else if (val != null) {
                            data.put("value", val.toString());
                        }
                        if (!data.isEmpty()) {
                            doctors.add(data);
                        }
                    }
                } catch (Exception e) {
                    log.error("[DoctorRepository] Error reading snapshot: {}", e.getMessage(), e);
                    firebaseError.set("Snapshot read error: " + e.getMessage());
                } finally {
                    latch.countDown();
                }
            }

            @Override
            public void onCancelled(DatabaseError databaseError) {
                log.error("[DoctorRepository] Firebase cancelled: {} - {}", databaseError.getCode(),
                        databaseError.getMessage());
                firebaseError.set(databaseError.getMessage());
                latch.countDown();
            }
        });

        try {
            boolean completed = latch.await(15, TimeUnit.SECONDS);
            if (!completed) {
                log.error("[DoctorRepository] Timeout waiting for Firebase response for city: {}", normalizedCity);
                throw new AppException(HttpStatus.GATEWAY_TIMEOUT,
                        "Timeout fetching doctors for city: " + normalizedCity);
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            log.error("[DoctorRepository] Interrupted while waiting for Firebase");
            throw new AppException(HttpStatus.INTERNAL_SERVER_ERROR, "Doctor fetch interrupted");
        }

        if (firebaseError.get() != null) {
            log.error("[DoctorRepository] Firebase error: {}", firebaseError.get());
            throw new AppException(HttpStatus.INTERNAL_SERVER_ERROR, "Firebase error: " + firebaseError.get());
        }

        log.info("[DoctorRepository] Returning {} doctors for city: {}", doctors.size(), normalizedCity);
        return doctors;
    }
}
