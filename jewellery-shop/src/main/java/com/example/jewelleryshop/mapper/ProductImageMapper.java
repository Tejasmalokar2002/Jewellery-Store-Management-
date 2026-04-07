package com.example.jewelleryshop.mapper;

import com.example.jewelleryshop.domain.ProductImage;
import com.example.jewelleryshop.dto.ProductImageDTO;
import org.springframework.stereotype.Component;

@Component
public class ProductImageMapper {

    public ProductImageDTO toDto(ProductImage image) {
        ProductImageDTO dto = new ProductImageDTO();
        dto.setId(image.getId());
        dto.setProductId(image.getProduct().getId());
        dto.setImageUrl(image.getImageUrl());
        dto.setPrimary(image.isPrimary());
        return dto;
    }

    public ProductImage toEntity(ProductImageDTO dto) {
        ProductImage image = new ProductImage();
        image.setId(dto.getId());
        // Product will be set in the service
        image.setImageUrl(dto.getImageUrl());
        image.setPrimary(dto.isPrimary());
        return image;
    }
}
