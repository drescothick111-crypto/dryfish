package com.dryfishstore.security;

import com.dryfishstore.entity.User;
import com.dryfishstore.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;

    /**
     * Spring Security identifies users by a "username" string.
     * For this app, we use the user ID as the principal identifier
     * so that users without email/phone (edge cases) still work.
     * The actual auth flows (Google, OTP) look up by email/phone/googleId.
     */
    @Override
    public UserDetails loadUserByUsername(String identifier) throws UsernameNotFoundException {
        User user;

        // Try email first, then phone, then google ID, then numeric ID
        if (identifier.contains("@")) {
            user = userRepository.findByEmail(identifier)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + identifier));
        } else if (identifier.matches("^[0-9]{10}$")) {
            user = userRepository.findByPhone(identifier)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + identifier));
        } else if (identifier.matches("^[0-9]+$")) {
            user = userRepository.findById(Long.parseLong(identifier))
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + identifier));
        } else {
            // Fall back to google ID
            user = userRepository.findByGoogleId(identifier)
                .orElseThrow(() -> new UsernameNotFoundException("User not found: " + identifier));
        }

        if (user.getStatus() == User.UserStatus.INACTIVE) {
            throw new UsernameNotFoundException("User account is inactive");
        }

        return new org.springframework.security.core.userdetails.User(
            String.valueOf(user.getId()),
            user.getPassword() != null ? user.getPassword() : "",
            Collections.singletonList(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
        );
    }
}
