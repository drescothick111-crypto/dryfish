package com.dryfishstore.dto.request;

import jakarta.validation.constraints.Min;
import lombok.Data;

@Data
public class StockUpdateRequest {

    @Min(value = 0, message = "Stock cannot be negative")
    private Integer stockQuantity;

    private Integer adjustment;
}
