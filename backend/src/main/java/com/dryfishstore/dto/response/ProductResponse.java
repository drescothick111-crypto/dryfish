package com.dryfishstore.dto.response;

import com.dryfishstore.entity.Product;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductResponse {

    private Long id;
    private String productName;
    private String nameEn;
    private String nameTa;
    private String slug;
    private String description;
    private String descriptionEn;
    private String descriptionTa;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private BigDecimal mrp;
    private Integer discountPercentage;
    private Integer stockQuantity;
    private String unit;
    private String weightLabel;
    private String saltLevel;
    private List<String> tags;
    private Boolean inStock;
    private String sku;
    private String imageUrl;
    private String status;
    private CategoryResponse category;
    private Double rating;
    private Integer ratingCount;

    public static ProductResponse from(Product p) {
        BigDecimal price = p.getPrice();
        BigDecimal mrp = p.getMrp();
        Integer discountPct = null;
        if (mrp != null && price != null && mrp.compareTo(price) > 0 && mrp.compareTo(BigDecimal.ZERO) > 0) {
            BigDecimal diff = mrp.subtract(price);
            discountPct = diff.multiply(BigDecimal.valueOf(100))
                .divide(mrp, 0, RoundingMode.HALF_UP)
                .intValue();
        }

        List<String> tagList = Collections.emptyList();
        if (p.getTags() != null && !p.getTags().isBlank()) {
            tagList = Arrays.stream(p.getTags().split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
        }

        String displayNameEn = p.getNameEn() != null ? p.getNameEn() : p.getProductName();

        return ProductResponse.builder()
            .id(p.getId())
            .productName(displayNameEn)
            .nameEn(displayNameEn)
            .nameTa(p.getNameTa())
            .slug(p.getSlug())
            .description(p.getDescriptionEn() != null ? p.getDescriptionEn() : p.getDescription())
            .descriptionEn(p.getDescriptionEn())
            .descriptionTa(p.getDescriptionTa())
            .price(price)
            .discountPrice(p.getDiscountPrice() != null ? p.getDiscountPrice() : price)
            .mrp(mrp)
            .discountPercentage(discountPct)
            .stockQuantity(p.getStockQuantity())
            .unit(p.getUnit())
            .weightLabel(p.getWeightLabel())
            .saltLevel(p.getSaltLevel() != null ? p.getSaltLevel() : "REGULAR")
            .tags(tagList)
            .inStock(p.getInStock() != null ? p.getInStock() : (p.getStockQuantity() > 0))
            .sku(p.getSku())
            .imageUrl(p.getImageUrl())
            .status(p.getStatus() != null ? p.getStatus().name() : null)
            .category(p.getCategory() != null ? CategoryResponse.from(p.getCategory()) : null)
            .rating(p.getRating())
            .ratingCount(p.getRatingCount())
            .build();
    }
}
