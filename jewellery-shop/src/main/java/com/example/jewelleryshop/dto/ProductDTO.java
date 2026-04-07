package com.example.jewelleryshop.dto;

import com.example.jewelleryshop.common.MetalType;
import com.example.jewelleryshop.common.ProductStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProductDTO {
    private Long id;
    private String name;
    private String slug;
    private Long categoryId;
    private MetalType metalType;
    private String description;
    private int stock;
    private ProductStatus status;
}
