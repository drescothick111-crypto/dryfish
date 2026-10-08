package com.dryfishstore.service;

import com.dryfishstore.dto.request.ProductRequest;
import com.dryfishstore.dto.request.StockUpdateRequest;
import com.dryfishstore.dto.response.ProductResponse;
import com.dryfishstore.entity.Category;
import com.dryfishstore.entity.Product;
import com.dryfishstore.exception.BusinessException;
import com.dryfishstore.exception.ResourceNotFoundException;
import com.dryfishstore.repository.CategoryRepository;
import com.dryfishstore.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.Normalizer;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AdminProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

    @Transactional(readOnly = true)
    public List<ProductResponse> listAll() {
        return productRepository.findAllWithCategory().stream()
            .map(ProductResponse::from)
            .toList();
    }

    @Transactional
    public ProductResponse create(ProductRequest request) {
        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));

        String slug = uniqueSlug(toSlug(request.getProductName()), null);
        String sku = resolveSku(request.getSku(), null);

        int stock = request.getStockQuantity() == null ? 0 : request.getStockQuantity();
        Product product = Product.builder()
            .productName(request.getProductName().trim())
            .slug(slug)
            .description(request.getDescription())
            .category(category)
            .price(request.getPrice())
            .discountPrice(request.getDiscountPrice())
            .stockQuantity(stock)
            .unit(blankToNull(request.getUnit()) != null ? request.getUnit() : "kg")
            .weight(request.getWeight())
            .sku(sku)
            .imageUrl(request.getImageUrl())
            .status(resolveStatus(request.getStatus(), stock))
            .rating(0.0)
            .ratingCount(0)
            .build();

        return ProductResponse.from(productRepository.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));

        Category category = categoryRepository.findById(request.getCategoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));

        product.setProductName(request.getProductName().trim());
        product.setSlug(uniqueSlug(toSlug(request.getProductName()), id));
        product.setDescription(request.getDescription());
        product.setCategory(category);
        product.setPrice(request.getPrice());
        product.setDiscountPrice(request.getDiscountPrice());
        product.setUnit(blankToNull(request.getUnit()) != null ? request.getUnit() : product.getUnit());
        product.setWeight(request.getWeight());
        product.setSku(resolveSku(request.getSku(), id));
        product.setImageUrl(request.getImageUrl());

        if (request.getStockQuantity() != null) {
            product.setStockQuantity(request.getStockQuantity());
        }
        product.setStatus(resolveStatus(request.getStatus(), product.getStockQuantity()));

        return ProductResponse.from(productRepository.save(product));
    }

    @Transactional
    public void delete(Long id) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));
        productRepository.delete(product);
    }

    @Transactional
    public ProductResponse updateStock(Long id, StockUpdateRequest request) {
        Product product = productRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Product", "id", id));

        int nextStock;
        if (request.getAdjustment() != null) {
            nextStock = product.getStockQuantity() + request.getAdjustment();
        } else if (request.getStockQuantity() != null) {
            nextStock = request.getStockQuantity();
        } else {
            throw new BusinessException("Provide stockQuantity or adjustment", "STOCK_VALUE_REQUIRED");
        }

        if (nextStock < 0) {
            throw new BusinessException("Stock cannot go below zero", "INVALID_STOCK");
        }

        product.setStockQuantity(nextStock);
        if (nextStock == 0) {
            product.setStatus(Product.ProductStatus.OUT_OF_STOCK);
        } else if (product.getStatus() == Product.ProductStatus.OUT_OF_STOCK) {
            product.setStatus(Product.ProductStatus.ACTIVE);
        }

        return ProductResponse.from(productRepository.save(product));
    }

    private Product.ProductStatus resolveStatus(String status, int stock) {
        if (stock <= 0) {
            return Product.ProductStatus.OUT_OF_STOCK;
        }
        if (status == null || status.isBlank()) {
            return Product.ProductStatus.ACTIVE;
        }
        try {
            return Product.ProductStatus.valueOf(status.trim().toUpperCase(Locale.ROOT));
        } catch (IllegalArgumentException ex) {
            throw new BusinessException("Invalid product status", "INVALID_STATUS");
        }
    }

    private String resolveSku(String sku, Long currentId) {
        String value = blankToNull(sku);
        if (value == null) {
            return "SKU-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase(Locale.ROOT);
        }
        productRepository.findBySku(value).ifPresent(existing -> {
            if (currentId == null || !existing.getId().equals(currentId)) {
                throw new BusinessException("SKU already exists", "SKU_EXISTS");
            }
        });
        return value;
    }

    private String uniqueSlug(String base, Long currentId) {
        String slug = base == null || base.isBlank() ? "product" : base;
        String candidate = slug;
        int i = 2;
        while (true) {
            var existing = productRepository.findBySlug(candidate);
            if (existing.isEmpty() || (currentId != null && existing.get().getId().equals(currentId))) {
                return candidate;
            }
            candidate = slug + "-" + i++;
        }
    }

    private String toSlug(String name) {
        String normalized = Normalizer.normalize(name, Normalizer.Form.NFD)
            .replaceAll("\\p{M}", "")
            .toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9]+", "-")
            .replaceAll("(^-|-$)", "");
        return normalized.isBlank() ? "product" : normalized;
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
