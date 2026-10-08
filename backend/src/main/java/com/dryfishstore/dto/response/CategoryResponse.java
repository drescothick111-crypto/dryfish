package com.dryfishstore.dto.response;

import com.dryfishstore.entity.Category;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CategoryResponse {

    private Long id;
    private String name;
    private String nameEn;
    private String nameTa;
    private String slug;
    private Integer sortOrder;
    private String description;
    private String imageUrl;
    private String status;

    public static CategoryResponse from(Category c) {
        return CategoryResponse.builder()
            .id(c.getId())
            .name(c.getName() != null ? c.getName() : c.getNameEn())
            .nameEn(c.getNameEn() != null ? c.getNameEn() : c.getName())
            .nameTa(c.getNameTa())
            .slug(c.getSlug())
            .sortOrder(c.getSortOrder() != null ? c.getSortOrder() : 0)
            .description(c.getDescription())
            .imageUrl(c.getImageUrl())
            .status(c.getStatus() != null ? c.getStatus().name() : "ACTIVE")
            .build();
    }
}
