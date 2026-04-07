package com.example.jewelleryshop.mapper;

import com.example.jewelleryshop.domain.ProductVariant;
import com.example.jewelleryshop.dto.ProductVariantDTO;
import org.springframework.stereotype.Component;

@Component
public class ProductVariantMapper {

    public ProductVariantDTO toDto(ProductVariant variant) {
        ProductVariantDTO dto = new ProductVariantDTO();
        dto.setId(variant.getId());
        dto.setProductId(variant.getProduct().getId());
        dto.setWeight(variant.getWeight());
        dto.setPrice(variant.getPrice());
        dto.setMakingCharges(variant.getMakingCharges());
        dto.setStoneCharges(variant.getStoneCharges());
        return dto;
    }

    public ProductVariant toEntity(ProductVariantDTO dto) {
        ProductVariant variant = new ProductVariant();
        variant.setId(dto.getId());
        // Product will be set in the service
        variant.setWeight(dto.getWeight());
        variant.setPrice(dto.getPrice());
        variant.setMakingCharges(dto.getMakingCharges());
        variant.setStoneCharges(dto.getStoneCharges());
        return variant;
    }
}
