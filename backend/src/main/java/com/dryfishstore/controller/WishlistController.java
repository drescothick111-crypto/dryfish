package com.dryfishstore.controller;

import com.dryfishstore.dto.response.ApiResponse;
import com.dryfishstore.dto.response.ProductResponse;
import com.dryfishstore.entity.Product;
import com.dryfishstore.entity.User;
import com.dryfishstore.entity.Wishlist;
import com.dryfishstore.exception.ResourceNotFoundException;
import com.dryfishstore.repository.ProductRepository;
import com.dryfishstore.repository.UserRepository;
import com.dryfishstore.repository.WishlistRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
@RequiredArgsConstructor
@Tag(name = "Wishlist", description = "User wishlist endpoints")
public class WishlistController {

    private final WishlistRepository wishlistRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @GetMapping
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ProductResponse>>> getWishlist(Authentication authentication) {
        Long userId = extractUserId(authentication);
        List<Wishlist> wishlists = wishlistRepository.findByUserId(userId);

        List<ProductResponse> products = wishlists.stream()
            .map(w -> ProductResponse.from(w.getProduct()))
            .toList();

        return ResponseEntity.ok(ApiResponse.success(products, "Wishlist items fetched"));
    }

    @PostMapping("/{productId}")
    @Transactional
    public ResponseEntity<ApiResponse<String>> addToWishlist(
            Authentication authentication,
            @PathVariable Long productId) {

        Long userId = extractUserId(authentication);

        if (wishlistRepository.findByUserIdAndProductId(userId, productId).isEmpty()) {
            User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
            Product product = productRepository.findById(productId)
                .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));

            Wishlist item = Wishlist.builder()
                .user(user)
                .product(product)
                .build();
            wishlistRepository.save(item);
        }

        return ResponseEntity.ok(ApiResponse.success("Product added to wishlist", "Added"));
    }

    @DeleteMapping("/{productId}")
    @Transactional
    public ResponseEntity<ApiResponse<String>> removeFromWishlist(
            Authentication authentication,
            @PathVariable Long productId) {

        Long userId = extractUserId(authentication);
        wishlistRepository.deleteByUserIdAndProductId(userId, productId);
        return ResponseEntity.ok(ApiResponse.success("Product removed from wishlist", "Removed"));
    }

    private Long extractUserId(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            throw new IllegalArgumentException("User unauthenticated");
        }
        return Long.parseLong(authentication.getName());
    }
}
