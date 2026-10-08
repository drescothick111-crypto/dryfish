package com.dryfishstore.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

/**
 * In-memory OTP store so the app can run without Redis during local development.
 */
@Service
@Slf4j
public class OtpStoreService {

    private final ConcurrentHashMap<String, OtpRecord> codes = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, AttemptRecord> attempts = new ConcurrentHashMap<>();
    private final ConcurrentHashMap<String, Long> cooldowns = new ConcurrentHashMap<>();

    @Value("${app.otp.expiry-seconds}")
    private Long expirySeconds;

    @Value("${app.otp.resend-cooldown-seconds}")
    private Long cooldownSeconds;

    @Value("${app.otp.max-attempts}")
    private Integer maxAttempts;

    public void save(String phone, String code) {
        long now = System.currentTimeMillis();
        codes.put(phone, new OtpRecord(code, now + expirySeconds * 1000));
        attempts.remove(phone);
        cooldowns.put(phone, now + cooldownSeconds * 1000);
    }

    public Optional<String> get(String phone) {
        OtpRecord record = codes.get(phone);
        if (record == null) {
            return Optional.empty();
        }
        if (record.expiresAt() < System.currentTimeMillis()) {
            codes.remove(phone);
            return Optional.empty();
        }
        return Optional.of(record.code());
    }

    public boolean isInCooldown(String phone) {
        Long until = cooldowns.get(phone);
        if (until == null) {
            return false;
        }
        if (until < System.currentTimeMillis()) {
            cooldowns.remove(phone);
            return false;
        }
        return true;
    }

    public int incrementAttempts(String phone) {
        long now = System.currentTimeMillis();
        AttemptRecord next = attempts.compute(phone, (key, current) -> {
            if (current == null || current.expiresAt() < now) {
                return new AttemptRecord(1, now + expirySeconds * 1000);
            }
            return new AttemptRecord(current.count() + 1, current.expiresAt());
        });
        return next.count();
    }

    public boolean isLockedOut(String phone) {
        AttemptRecord record = attempts.get(phone);
        if (record == null || record.expiresAt() < System.currentTimeMillis()) {
            return false;
        }
        return record.count() >= maxAttempts;
    }

    public void delete(String phone) {
        codes.remove(phone);
        attempts.remove(phone);
        cooldowns.remove(phone);
    }

    public Long getExpirySeconds() {
        return expirySeconds;
    }

    private record OtpRecord(String code, long expiresAt) {}

    private record AttemptRecord(int count, long expiresAt) {}
}
