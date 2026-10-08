package com.dryfishstore.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "products")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String productName;

    @Column(name = "name_en")
    private String nameEn;

    @Column(name = "name_ta")
    private String nameTa;

    @Column(unique = true, nullable = false)
    private String slug;

    @Column(length = 2000)
    private String description;

    @Column(name = "description_en", length = 2000)
    private String descriptionEn;

    @Column(name = "description_ta", length = 2000)
    private String descriptionTa;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal price;

    @Column(precision = 10, scale = 2)
    private BigDecimal discountPrice;

    @Column(precision = 10, scale = 2)
    private BigDecimal mrp;

    @Column(nullable = false)
    @Builder.Default
    private Integer stockQuantity = 0;

    private String unit;

    @Column(name = "weight_label")
    private String weightLabel;

    private Double weight;

    @Column(name = "salt_level")
    @Builder.Default
    private String saltLevel = "REGULAR";

    @Column(length = 500)
    private String tags;

    @Column(name = "in_stock")
    @Builder.Default
    private Boolean inStock = true;

    @Column(unique = true)
    private String sku;

    private String imageUrl;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private ProductStatus status = ProductStatus.ACTIVE;

    @Builder.Default
    private Double rating = 0.0;

    @Builder.Default
    private Integer ratingCount = 0;

    @CreationTimestamp
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ProductImage> images;

    public enum ProductStatus {
        ACTIVE, INACTIVE, OUT_OF_STOCK
    }
}
