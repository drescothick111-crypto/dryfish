package com.dryfishstore.controller;

import com.dryfishstore.dto.request.AdminLoginRequest;
import com.dryfishstore.dto.request.GoogleLoginRequest;
import com.dryfishstore.dto.request.RefreshTokenRequest;
import com.dryfishstore.dto.request.SendOtpRequest;
import com.dryfishstore.dto.request.VerifyOtpRequest;
import com.dryfishstore.dto.response.ApiResponse;
import com.dryfishstore.dto.response.AuthResponse;
import com.dryfishstore.dto.response.SendOtpResponse;
import com.dryfishstore.service.AuthService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Google OAuth and Phone OTP login")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/google")
    @Operation(summary = "Login with Google ID token")
    public ResponseEntity<ApiResponse<AuthResponse>> loginWithGoogle(
            @Valid @RequestBody GoogleLoginRequest request) {
        AuthResponse response = authService.loginWithGoogle(request);
        String msg = Boolean.TRUE.equals(response.getIsNewUser())
            ? "Account created successfully"
            : "Login successful";
        return ResponseEntity.ok(ApiResponse.success(response, msg));
    }

    @PostMapping("/send-otp")
    @Operation(summary = "Send OTP to a phone number")
    public ResponseEntity<ApiResponse<SendOtpResponse>> sendOtp(
            @Valid @RequestBody SendOtpRequest request) {
        SendOtpResponse response = authService.sendOtp(request);
        return ResponseEntity.ok(ApiResponse.success(response, "OTP sent"));
    }

    @PostMapping("/verify-otp")
    @Operation(summary = "Verify OTP and issue tokens")
    public ResponseEntity<ApiResponse<AuthResponse>> verifyOtp(
            @Valid @RequestBody VerifyOtpRequest request) {
        AuthResponse response = authService.verifyOtp(request);
        String msg = Boolean.TRUE.equals(response.getIsNewUser())
            ? "Account created successfully"
            : "Login successful";
        return ResponseEntity.ok(ApiResponse.success(response, msg));
    }

    @PostMapping("/admin/login")
    @Operation(summary = "Admin login with email and password")
    public ResponseEntity<ApiResponse<AuthResponse>> adminLogin(
            @Valid @RequestBody AdminLoginRequest request) {
        AuthResponse response = authService.loginAdmin(request);
        return ResponseEntity.ok(ApiResponse.success(response, "Admin login successful"));
    }

    @PostMapping("/refresh")
    @Operation(summary = "Refresh access token")
    public ResponseEntity<ApiResponse<AuthResponse>> refresh(
            @Valid @RequestBody RefreshTokenRequest request) {
        AuthResponse response = authService.refreshToken(request.getRefreshToken());
        return ResponseEntity.ok(ApiResponse.success(response, "Token refreshed"));
    }
}
