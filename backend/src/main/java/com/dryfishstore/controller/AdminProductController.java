package com.dryfishstore.controller;

import com.dryfishstore.dto.request.ProductRequest;
import com.dryfishstore.dto.request.StockUpdateRequest;
import com.dryfishstore.dto.response.ApiResponse;
import com.dryfishstore.dto.response.ProductResponse;
import com.dryfishstore.service.AdminProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/products")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Admin Products", description = "Admin product and stock management")
public class AdminProductController {

    private final AdminProductService adminProductService;

    @GetMapping
    @Operation(summary = "List all products including inactive and out of stock")
    public ResponseEntity<ApiResponse<List<ProductResponse>>> list() {
        return ResponseEntity.ok(ApiResponse.success(adminProductService.listAll(), "Products fetched"));
    }

    @PostMapping
    @Operation(summary = "Create a product")
    public ResponseEntity<ApiResponse<ProductResponse>> create(@Valid @RequestBody ProductRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
            .body(ApiResponse.success(adminProductService.create(request), "Product created"));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a product")
    public ResponseEntity<ApiResponse<ProductResponse>> update(
            @PathVariable Long id,
            @Valid @RequestBody ProductRequest request) {
        return ResponseEntity.ok(ApiResponse.success(adminProductService.update(id, request), "Product updated"));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Remove a product")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        adminProductService.delete(id);
        return ResponseEntity.ok(ApiResponse.success(null, "Product removed"));
    }

    @PatchMapping("/{id}/stock")
    @Operation(summary = "Set or adjust product stock")
    public ResponseEntity<ApiResponse<ProductResponse>> updateStock(
            @PathVariable Long id,
            @Valid @RequestBody StockUpdateRequest request) {
        return ResponseEntity.ok(ApiResponse.success(adminProductService.updateStock(id, request), "Stock updated"));
    }
}
