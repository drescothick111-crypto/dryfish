package com.dryfishstore.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

/**
 * SMS delivery stub.
 * Replace the body of sendOtp() with an actual provider SDK:
 *   - MSG91 (India)
 *   - Twilio
 *   - AWS SNS
 *   - Fast2SMS
 *
 * The interface is intentionally narrow so swapping providers later
 * is a one-class change.
 */
@Service
@Slf4j
public class SmsService {

    public void sendOtp(String phone, String code) {
        // TODO: integrate real SMS provider
        log.info("SMS -> +91{}: Your DryFishStore OTP is {}", phone, code);
    }

    public void sendOrderUpdate(String phone, String message) {
        log.info("SMS -> +91{}: {}", phone, message);
    }
}
