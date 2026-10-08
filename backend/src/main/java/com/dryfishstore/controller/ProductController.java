package com.dryfishstore.controller;

import com.dryfishstore.dto.response.ApiResponse;
import com.dryfishstore.dto.response.ProductResponse;
import com.dryfishstore.entity.Product;
import com.dryfishstore.exception.ResourceNotFoundException;
import com.dryfishstore.repository.ProductRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import com.dryfishstore.config.DataInitializer;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
@Tag(name = "Products", description = "Public product browsing")
public class ProductController {

    private final ProductRepository productRepository;
    private final DataInitializer dataInitializer;

    @PostMapping("/seed")
    public ResponseEntity<ApiResponse<String>> seedProducts() {
        try {
            dataInitializer.seedProducts();
            return ResponseEntity.ok(ApiResponse.success("Products seeded successfully", "Seeded"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(ApiResponse.error("Seeding failed: " + e.getClass().getName() + " - " + e.getMessage(), "SEEDING_FAILED"));
        }
    }

    @GetMapping
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<Map<String, Object>>> getProducts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String salt,
            @RequestParam(required = false) String tag,
            @RequestParam(required = false) Boolean inStock) {

        String queryParam = q != null && !q.isBlank() ? q : search;
        String queryClean = queryParam == null ? "" : queryParam.toLowerCase(Locale.ROOT).trim();
        String cat = category == null ? "" : category.toLowerCase(Locale.ROOT).trim();
        String saltClean = salt == null ? "" : salt.toUpperCase(Locale.ROOT).trim();
        String tagClean = tag == null ? "" : tag.toLowerCase(Locale.ROOT).trim();

        List<ProductResponse> products = productRepository.findAllWithCategory().stream()
            .filter(p -> p.getStatus() == Product.ProductStatus.ACTIVE)
            .filter(p -> inStock == null || (p.getInStock() != null && p.getInStock().equals(inStock)))
            .filter(p -> cat.isBlank() || (p.getCategory() != null && (
                String.valueOf(p.getCategory().getId()).equalsIgnoreCase(cat) ||
                (p.getCategory().getSlug() != null && p.getCategory().getSlug().equalsIgnoreCase(cat)) ||
                (p.getCategory().getName() != null && p.getCategory().getName().toLowerCase(Locale.ROOT).contains(cat)) ||
                (p.getCategory().getNameEn() != null && p.getCategory().getNameEn().toLowerCase(Locale.ROOT).contains(cat)) ||
                (p.getCategory().getNameTa() != null && p.getCategory().getNameTa().contains(cat))
            )))
            .filter(p -> saltClean.isBlank() || (p.getSaltLevel() != null && p.getSaltLevel().equalsIgnoreCase(saltClean)))
            .filter(p -> tagClean.isBlank() || (p.getTags() != null && p.getTags().toLowerCase(Locale.ROOT).contains(tagClean)))
            .filter(p -> queryClean.isBlank() ||
                (p.getNameEn() != null && p.getNameEn().toLowerCase(Locale.ROOT).contains(queryClean)) ||
                (p.getProductName() != null && p.getProductName().toLowerCase(Locale.ROOT).contains(queryClean)) ||
                (p.getNameTa() != null && p.getNameTa().toLowerCase(Locale.ROOT).contains(queryClean)) ||
                (p.getTags() != null && p.getTags().toLowerCase(Locale.ROOT).contains(queryClean)) ||
                (p.getCategory() != null && p.getCategory().getName() != null && p.getCategory().getName().toLowerCase(Locale.ROOT).contains(queryClean)) ||
                (p.getCategory() != null && p.getCategory().getNameTa() != null && p.getCategory().getNameTa().contains(queryClean)) ||
                (p.getDescriptionEn() != null && p.getDescriptionEn().toLowerCase(Locale.ROOT).contains(queryClean)) ||
                (p.getDescriptionTa() != null && p.getDescriptionTa().contains(queryClean)) ||
                (p.getDescription() != null && p.getDescription().toLowerCase(Locale.ROOT).contains(queryClean))
            )
            .map(ProductResponse::from)
            .toList();

        int from = Math.min(page * size, products.size());
        int to = Math.min(from + size, products.size());
        List<ProductResponse> content = products.subList(from, to);

        return ResponseEntity.ok(ApiResponse.success(Map.of(
            "content", content,
            "totalElements", products.size(),
            "page", page,
            "size", size
        ), "Products fetched"));
    }

    @GetMapping("/featured")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ProductResponse>>> featured() {
        return ResponseEntity.ok(ApiResponse.success(activeProducts().stream().limit(12).toList(), "Featured products"));
    }

    @GetMapping("/best-sellers")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ProductResponse>>> bestSellers() {
        return ResponseEntity.ok(ApiResponse.success(
            activeProducts().stream()
                .sorted(Comparator.comparing(ProductResponse::getRating, Comparator.nullsLast(Comparator.reverseOrder())))
                .limit(12)
                .toList(),
            "Best sellers"
        ));
    }

    @GetMapping("/new-arrivals")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ProductResponse>>> newArrivals() {
        return ResponseEntity.ok(ApiResponse.success(activeProducts().stream().limit(12).toList(), "New arrivals"));
    }

    @GetMapping("/search")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ProductResponse>>> search(@RequestParam("q") String query) {
        String q = query == null ? "" : query.toLowerCase(Locale.ROOT).trim();
        List<ProductResponse> products = productRepository.findAllWithCategory().stream()
            .filter(p -> p.getStatus() == Product.ProductStatus.ACTIVE)
            .filter(p -> q.isBlank() ||
                (p.getNameEn() != null && p.getNameEn().toLowerCase(Locale.ROOT).contains(q)) ||
                (p.getProductName() != null && p.getProductName().toLowerCase(Locale.ROOT).contains(q)) ||
                (p.getNameTa() != null && p.getNameTa().toLowerCase(Locale.ROOT).contains(q)) ||
                (p.getTags() != null && p.getTags().toLowerCase(Locale.ROOT).contains(q)) ||
                (p.getCategory() != null && p.getCategory().getName() != null && p.getCategory().getName().toLowerCase(Locale.ROOT).contains(q)) ||
                (p.getCategory() != null && p.getCategory().getNameTa() != null && p.getCategory().getNameTa().contains(q)) ||
                (p.getDescriptionEn() != null && p.getDescriptionEn().toLowerCase(Locale.ROOT).contains(q)) ||
                (p.getDescriptionTa() != null && p.getDescriptionTa().contains(q)) ||
                (p.getDescription() != null && p.getDescription().toLowerCase(Locale.ROOT).contains(q))
            )
            .map(ProductResponse::from)
            .toList();
        return ResponseEntity.ok(ApiResponse.success(products, "Search results"));
    }

    @GetMapping("/slug/{slug}")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<ProductResponse>> getBySlugPath(@PathVariable String slug) {
        return getProduct(slug);
    }

    @GetMapping("/{productId}/related")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ProductResponse>>> related(@PathVariable Long productId) {
        Product product = productRepository.findById(productId)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", productId));

        List<ProductResponse> related = productRepository.findAllWithCategory().stream()
            .filter(p -> p.getStatus() == Product.ProductStatus.ACTIVE)
            .filter(p -> !p.getId().equals(productId))
            .filter(p -> product.getCategory() == null
                || (p.getCategory() != null && p.getCategory().getId().equals(product.getCategory().getId())))
            .limit(4)
            .map(ProductResponse::from)
            .toList();

        return ResponseEntity.ok(ApiResponse.success(related, "Related products"));
    }

    @GetMapping("/{slug}")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<ProductResponse>> getProduct(@PathVariable String slug) {
        Product p = productRepository.findBySlug(slug)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "slug", slug));
        if (p.getCategory() != null) {
            p.getCategory().getName();
        }
        return ResponseEntity.ok(ApiResponse.success(ProductResponse.from(p), "Product fetched"));
    }

    private List<ProductResponse> activeProducts() {
        return productRepository.findAllWithCategory().stream()
            .filter(p -> p.getStatus() == Product.ProductStatus.ACTIVE)
            .map(ProductResponse::from)
            .toList();
    }
}
