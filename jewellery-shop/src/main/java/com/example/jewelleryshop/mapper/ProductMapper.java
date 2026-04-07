package com.example.jewelleryshop.mapper;

import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.dto.ProductDTO;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public ProductDTO toDto(Product product) {
        ProductDTO dto = new ProductDTO();
        dto.setId(product.getId());
        dto.setName(product.getName());
        dto.setSlug(product.getSlug());
        dto.setCategoryId(product.getCategory().getId());
        dto.setMetalType(product.getMetalType());
        dto.setDescription(product.getDescription());
        dto.setStock(product.getStock());
        dto.setStatus(product.getStatus());
        return dto;
    }

    public Product toEntity(ProductDTO dto) {
        Product product = new Product();
        product.setId(dto.getId());
        product.setName(dto.getName());
        product.setSlug(dto.getSlug());
        // Category will be set in the service
        product.setMetalType(dto.getMetalType());
        product.setDescription(dto.getDescription());
        product.setStock(dto.getStock());
        product.setStatus(dto.getStatus());
        return product;
    }
}
