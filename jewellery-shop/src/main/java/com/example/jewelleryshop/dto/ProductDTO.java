package com.example.jewelleryshop.dto;

import com.example.jewelleryshop.common.MetalType;
import com.example.jewelleryshop.common.ProductStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDTO {
    private Long id;

    @NotBlank(message = "Product name is required")
    private String name;

    @NotBlank(message = "Product slug is required")
    private String slug;

    @NotNull(message = "Category ID is required")
    private Long categoryId;

    @NotNull(message = "Metal type is required")
    private MetalType metalType;

    private String description;

    @Min(value = 0, message = "Stock cannot be negative")
    private int stock;

    @NotNull(message = "Product status is required")
    private ProductStatus status;
}
