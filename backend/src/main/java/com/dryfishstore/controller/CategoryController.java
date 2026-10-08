package com.dryfishstore.controller;

import com.dryfishstore.dto.response.ApiResponse;
import com.dryfishstore.dto.response.CategoryResponse;
import com.dryfishstore.entity.Category;
import com.dryfishstore.repository.CategoryRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@Tag(name = "Categories", description = "Public category browsing")
public class CategoryController {

    private final CategoryRepository categoryRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<CategoryResponse>>> getCategories() {
        List<CategoryResponse> categories = categoryRepository
            .findByStatus(Category.CategoryStatus.ACTIVE)
            .stream()
            .map(CategoryResponse::from)
            .sorted(java.util.Comparator.comparing(CategoryResponse::getSortOrder, java.util.Comparator.nullsLast(java.util.Comparator.naturalOrder())))
            .toList();
        return ResponseEntity.ok(ApiResponse.success(categories, "Categories fetched"));
    }
}
