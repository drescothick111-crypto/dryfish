package com.dryfishstore.dto.response;

import com.dryfishstore.entity.User;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private String phone;
    private String avatarUrl;
    private String role;
    private String status;
    private String authProvider;
    private String createdAt;

    public static UserResponse from(User user) {
        return UserResponse.builder()
            .id(user.getId())
            .name(user.getName())
            .email(user.getEmail())
            .phone(user.getPhone())
            .avatarUrl(user.getAvatarUrl())
            .role(user.getRole().name())
            .status(user.getStatus().name())
            .authProvider(user.getAuthProvider().name())
            .createdAt(user.getCreatedAt() != null ? user.getCreatedAt().toString() : null)
            .build();
    }
}
