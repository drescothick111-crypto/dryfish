package com.dryfishstore.controller;

import com.dryfishstore.dto.response.ApiResponse;
import com.dryfishstore.dto.response.ProductResponse;
import com.dryfishstore.entity.Cart;
import com.dryfishstore.entity.CartItem;
import com.dryfishstore.entity.Product;
import com.dryfishstore.entity.User;
import com.dryfishstore.exception.ResourceNotFoundException;
import com.dryfishstore.repository.CartRepository;
import com.dryfishstore.repository.ProductRepository;
import com.dryfishstore.repository.UserRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@Tag(name = "Cart", description = "User shopping cart endpoints")
public class CartController {

    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @GetMapping
    @Transactional
    public ResponseEntity<ApiResponse<Map<String, Object>>> getCart(Authentication authentication) {
        Long userId = extractUserId(authentication);
        Cart cart = getOrCreateCart(userId);
        return ResponseEntity.ok(ApiResponse.success(formatCartResponse(cart), "Cart retrieved"));
    }

    @PostMapping("/items")
    @Transactional
    public ResponseEntity<ApiResponse<Map<String, Object>>> addItem(
            Authentication authentication,
            @RequestBody AddItemRequest request) {

        Long userId = extractUserId(authentication);
        Cart cart = getOrCreateCart(userId);

        Product product = productRepository.findById(request.getProductId())
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", request.getProductId()));

        Optional<CartItem> existingItem = cart.getItems().stream()
            .filter(item -> item.getProduct().getId().equals(product.getId()))
            .findFirst();

        int qtyToAdd = request.getQuantity() != null && request.getQuantity() > 0 ? request.getQuantity() : 1;

        if (existingItem.isPresent()) {
            CartItem item = existingItem.get();
            item.setQuantity(item.getQuantity() + qtyToAdd);
        } else {
            BigDecimal price = product.getDiscountPrice() != null && product.getDiscountPrice().compareTo(BigDecimal.ZERO) > 0
                ? product.getDiscountPrice()
                : product.getPrice();

            CartItem newItem = CartItem.builder()
                .cart(cart)
                .product(product)
                .quantity(qtyToAdd)
                .price(price)
                .build();
            cart.getItems().add(newItem);
        }

        Cart updated = cartRepository.save(cart);
        return ResponseEntity.ok(ApiResponse.success(formatCartResponse(updated), "Item added to cart"));
    }

    @PutMapping("/items/{itemId}")
    @Transactional
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateItemQuantity(
            Authentication authentication,
            @PathVariable Long itemId,
            @RequestBody UpdateItemRequest request) {

        Long userId = extractUserId(authentication);
        Cart cart = getOrCreateCart(userId);

        CartItem item = cart.getItems().stream()
            .filter(i -> i.getId().equals(itemId))
            .findFirst()
            .orElseThrow(() -> new ResourceNotFoundException("CartItem", "id", itemId));

        if (request.getQuantity() != null && request.getQuantity() > 0) {
            item.setQuantity(request.getQuantity());
        } else {
            cart.getItems().remove(item);
        }

        Cart updated = cartRepository.save(cart);
        return ResponseEntity.ok(ApiResponse.success(formatCartResponse(updated), "Cart item updated"));
    }

    @DeleteMapping("/items/{itemId}")
    @Transactional
    public ResponseEntity<ApiResponse<Map<String, Object>>> removeItem(
            Authentication authentication,
            @PathVariable Long itemId) {

        Long userId = extractUserId(authentication);
        Cart cart = getOrCreateCart(userId);

        cart.getItems().removeIf(item -> item.getId().equals(itemId));

        Cart updated = cartRepository.save(cart);
        return ResponseEntity.ok(ApiResponse.success(formatCartResponse(updated), "Item removed from cart"));
    }

    @DeleteMapping
    @Transactional
    public ResponseEntity<ApiResponse<Map<String, Object>>> clearCart(Authentication authentication) {
        Long userId = extractUserId(authentication);
        Cart cart = getOrCreateCart(userId);

        cart.getItems().clear();
        Cart updated = cartRepository.save(cart);
        return ResponseEntity.ok(ApiResponse.success(formatCartResponse(updated), "Cart cleared"));
    }

    private Long extractUserId(Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            throw new IllegalArgumentException("User unauthenticated");
        }
        return Long.parseLong(authentication.getName());
    }

    private Cart getOrCreateCart(Long userId) {
        return cartRepository.findByUserId(userId).orElseGet(() -> {
            User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
            Cart newCart = Cart.builder().user(user).build();
            return cartRepository.save(newCart);
        });
    }

    private Map<String, Object> formatCartResponse(Cart cart) {
        List<Map<String, Object>> itemsFormatted = cart.getItems().stream().map(item -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", item.getId());
            m.put("quantity", item.getQuantity());
            m.put("price", item.getPrice());
            m.put("product", ProductResponse.from(item.getProduct()));
            return m;
        }).toList();

        Map<String, Object> result = new HashMap<>();
        result.put("id", cart.getId());
        result.put("items", itemsFormatted);
        return result;
    }

    @Data
    public static class AddItemRequest {
        private Long productId;
        private Integer quantity;
    }

    @Data
    public static class UpdateItemRequest {
        private Integer quantity;
    }
}
