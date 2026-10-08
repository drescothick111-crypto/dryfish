package com.dryfishstore.service;

import com.dryfishstore.dto.request.AdminLoginRequest;
import com.dryfishstore.dto.request.GoogleLoginRequest;
import com.dryfishstore.dto.request.SendOtpRequest;
import com.dryfishstore.dto.request.VerifyOtpRequest;
import com.dryfishstore.dto.response.AuthResponse;
import com.dryfishstore.dto.response.SendOtpResponse;
import com.dryfishstore.dto.response.UserResponse;
import com.dryfishstore.entity.Cart;
import com.dryfishstore.entity.User;
import com.dryfishstore.exception.BusinessException;
import com.dryfishstore.repository.CartRepository;
import com.dryfishstore.repository.UserRepository;
import com.dryfishstore.security.JwtService;
import com.dryfishstore.util.OtpGenerator;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final CartRepository cartRepository;
    private final JwtService jwtService;
    private final UserDetailsService userDetailsService;
    private final GoogleTokenVerifier googleTokenVerifier;
    private final OtpStoreService otpStore;
    private final OtpGenerator otpGenerator;
    private final SmsService smsService;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.otp.dev-mode:false}")
    private boolean otpDevMode;

    /* ============================================================
       GOOGLE LOGIN
       ============================================================ */
    @Transactional
    public AuthResponse loginWithGoogle(GoogleLoginRequest request) {
        GoogleTokenVerifier.GoogleUser gUser = googleTokenVerifier.verify(request.getIdToken());

        // Look up by googleId first, then by email (link existing account)
        Optional<User> existing = userRepository.findByGoogleId(gUser.getGoogleId());
        if (existing.isEmpty() && gUser.getEmail() != null) {
            existing = userRepository.findByEmail(gUser.getEmail());
        }

        User user;
        boolean isNewUser = false;

        if (existing.isPresent()) {
            user = existing.get();
            // Backfill google ID + avatar if missing
            if (user.getGoogleId() == null) user.setGoogleId(gUser.getGoogleId());
            if (user.getAvatarUrl() == null) user.setAvatarUrl(gUser.getAvatarUrl());
            if (user.getEmail() == null && gUser.getEmail() != null) user.setEmail(gUser.getEmail());
            user = userRepository.save(user);
        } else {
            user = User.builder()
                .name(gUser.getName() != null ? gUser.getName() : "Customer")
                .email(gUser.getEmail())
                .googleId(gUser.getGoogleId())
                .avatarUrl(gUser.getAvatarUrl())
                .authProvider(User.AuthProvider.GOOGLE)
                .role(User.UserRole.CUSTOMER)
                .status(User.UserStatus.ACTIVE)
                .build();
            user = userRepository.save(user);
            createCartFor(user);
            isNewUser = true;
        }

        if (user.getStatus() == User.UserStatus.INACTIVE ||
            user.getStatus() == User.UserStatus.SUSPENDED) {
            throw new BusinessException("Account is not active. Please contact support.", "ACCOUNT_INACTIVE");
        }

        return buildAuthResponse(user, isNewUser);
    }

    /* ============================================================
       PHONE OTP — SEND
       ============================================================ */
    public SendOtpResponse sendOtp(SendOtpRequest request) {
        String phone = request.getPhone();

        if (otpStore.isInCooldown(phone)) {
            throw new BusinessException(
                "Please wait before requesting another OTP",
                "OTP_COOLDOWN"
            );
        }

        String code = otpGenerator.generate(6);
        otpStore.save(phone, code);

        if (otpDevMode) {
            log.info("📱 [DEV] OTP for {} is: {}", phone, code);
        }

        // Send via SMS provider (stub for now; swap with MSG91/Twilio later)
        smsService.sendOtp(phone, code);

        return SendOtpResponse.builder()
            .message("OTP sent successfully")
            .expiresIn(otpStore.getExpirySeconds())
            .build();
    }

    /* ============================================================
       PHONE OTP — VERIFY
       ============================================================ */
    @Transactional
    public AuthResponse verifyOtp(VerifyOtpRequest request) {
        String phone = request.getPhone();

        if (otpStore.isLockedOut(phone)) {
            throw new BusinessException(
                "Too many failed attempts. Please request a new OTP.",
                "OTP_LOCKED_OUT"
            );
        }

        String stored = otpStore.get(phone).orElseThrow(() ->
            new BusinessException("OTP has expired. Please request a new one.", "OTP_EXPIRED"));

        if (!stored.equals(request.getOtp())) {
            otpStore.incrementAttempts(phone);
            throw new BusinessException("Incorrect OTP", "INVALID_OTP");
        }

        otpStore.delete(phone);

        // Find or create user
        Optional<User> existing = userRepository.findByPhone(phone);
        User user;
        boolean isNewUser = false;

        if (existing.isPresent()) {
            user = existing.get();
        } else {
            String name = (request.getName() != null && !request.getName().isBlank())
                ? request.getName().trim()
                : "Customer";

            user = User.builder()
                .name(name)
                .phone(phone)
                .authProvider(User.AuthProvider.PHONE)
                .role(User.UserRole.CUSTOMER)
                .status(User.UserStatus.ACTIVE)
                .build();
            user = userRepository.save(user);
            createCartFor(user);
            isNewUser = true;
        }

        if (user.getStatus() == User.UserStatus.INACTIVE ||
            user.getStatus() == User.UserStatus.SUSPENDED) {
            throw new BusinessException("Account is not active. Please contact support.", "ACCOUNT_INACTIVE");
        }

        return buildAuthResponse(user, isNewUser);
    }

    /* ============================================================
       ADMIN EMAIL / PASSWORD LOGIN
       ============================================================ */
    public AuthResponse loginAdmin(AdminLoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail().trim())
            .or(() -> userRepository.findByEmail(request.getEmail().trim().toLowerCase()))
            .orElseThrow(() -> new BusinessException("Invalid email or password", "INVALID_CREDENTIALS"));

        if (user.getRole() != User.UserRole.ADMIN) {
            throw new BusinessException("Admin access only", "ADMIN_REQUIRED");
        }

        if (user.getStatus() == User.UserStatus.INACTIVE ||
            user.getStatus() == User.UserStatus.SUSPENDED) {
            throw new BusinessException("Account is not active. Please contact support.", "ACCOUNT_INACTIVE");
        }

        if (user.getPassword() == null || !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BusinessException("Invalid email or password", "INVALID_CREDENTIALS");
        }

        return buildAuthResponse(user, false);
    }

    /* ============================================================
       REFRESH TOKEN
       ============================================================ */
    public AuthResponse refreshToken(String refreshToken) {
        String identifier;
        try {
            identifier = jwtService.extractUsername(refreshToken);
        } catch (Exception e) {
            throw new BusinessException("Invalid refresh token", "INVALID_REFRESH_TOKEN");
        }

        Long userId;
        try {
            userId = Long.parseLong(identifier);
        } catch (NumberFormatException e) {
            throw new BusinessException("Invalid user ID in refresh token", "INVALID_REFRESH_TOKEN");
        }

        User user = userRepository.findById(userId)
            .orElseThrow(() -> new BusinessException("User not found", "USER_NOT_FOUND"));

        UserDetails userDetails = userDetailsService.loadUserByUsername(identifier);

        if (!jwtService.validateToken(refreshToken, userDetails)) {
            throw new BusinessException("Invalid refresh token", "INVALID_REFRESH_TOKEN");
        }

        String newAccessToken = jwtService.generateToken(userDetails);

        return AuthResponse.builder()
            .accessToken(newAccessToken)
            .refreshToken(refreshToken)
            .user(UserResponse.from(user))
            .isNewUser(false)
            .build();
    }

    /* ============================================================
       HELPERS
       ============================================================ */
    private void createCartFor(User user) {
        Cart cart = Cart.builder().user(user).build();
        cartRepository.save(cart);
    }

    private AuthResponse buildAuthResponse(User user, boolean isNewUser) {
        // The principal identifier used for JWT is the numeric user ID
        UserDetails userDetails = userDetailsService.loadUserByUsername(String.valueOf(user.getId()));
        String accessToken = jwtService.generateToken(userDetails);
        String refreshToken = jwtService.generateRefreshToken(userDetails);

        return AuthResponse.builder()
            .accessToken(accessToken)
            .refreshToken(refreshToken)
            .user(UserResponse.from(user))
            .isNewUser(isNewUser)
            .build();
    }
}
