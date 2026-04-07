package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.domain.ProductVariant;
import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.ProductVariantDTO;
import com.example.jewelleryshop.mapper.ProductVariantMapper;
import com.example.jewelleryshop.service.ProductVariantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ProductVariantController {

    @Autowired
    private ProductVariantService productVariantService;

    @Autowired
    private ProductVariantMapper productVariantMapper;

    @PostMapping("/products/{id}/variants")
    public ResponseEntity<ApiResponse<ProductVariantDTO>> createVariant(@PathVariable Long id, @RequestBody ProductVariantDTO variantDTO) {
        ProductVariant variant = productVariantMapper.toEntity(variantDTO);
        ProductVariantDTO createdVariant = productVariantMapper.toDto(productVariantService.createVariant(id, variant));
        return ResponseEntity.ok(new ApiResponse<>(createdVariant, "Variant created successfully", true));
    }

    @PutMapping("/variants/{id}")
    public ResponseEntity<ApiResponse<ProductVariantDTO>> updateVariant(@PathVariable Long id, @RequestBody ProductVariantDTO variantDTO) {
        ProductVariant variant = productVariantMapper.toEntity(variantDTO);
        ProductVariantDTO updatedVariant = productVariantMapper.toDto(productVariantService.updateVariant(id, variant));
        return ResponseEntity.ok(new ApiResponse<>(updatedVariant, "Variant updated successfully", true));
    }

    @DeleteMapping("/variants/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteVariant(@PathVariable Long id) {
        productVariantService.deleteVariant(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Variant deleted successfully", true));
    }
}
