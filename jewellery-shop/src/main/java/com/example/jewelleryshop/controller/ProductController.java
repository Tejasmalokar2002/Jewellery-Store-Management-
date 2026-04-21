package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.dto.ProductDTO;
import com.example.jewelleryshop.mapper.ProductMapper;
import com.example.jewelleryshop.service.ProductService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private ProductMapper productMapper;

    @GetMapping
    public ResponseEntity<ApiResponse<Page<ProductDTO>>> getProducts(Pageable pageable) {
        Page<ProductDTO> products = productService.getProducts(pageable).map(productMapper::toDto);
        return ResponseEntity.ok(new ApiResponse<>(products, "Products fetched successfully", true));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductDTO>> getProduct(@PathVariable Long id) {
        ProductDTO product = productMapper.toDto(productService.getProduct(id));
        return ResponseEntity.ok(new ApiResponse<>(product, "Product fetched successfully", true));
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<ApiResponse<ProductDTO>> getProductBySlug(@PathVariable String slug) {
        ProductDTO product = productMapper.toDto(productService.getProductBySlug(slug));
        return ResponseEntity.ok(new ApiResponse<>(product, "Product fetched successfully", true));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<ProductDTO>> createProduct(@Valid @RequestBody ProductDTO productDTO) {
        Product product = productMapper.toEntity(productDTO);
        ProductDTO created = productMapper.toDto(productService.createProduct(product, productDTO.getCategoryId()));
        return ResponseEntity.ok(new ApiResponse<>(created, "Product created successfully", true));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<ProductDTO>> updateProduct(@PathVariable Long id, @Valid @RequestBody ProductDTO productDTO) {
        Product product = productMapper.toEntity(productDTO);
        ProductDTO updated = productMapper.toDto(productService.updateProduct(id, product, productDTO.getCategoryId()));
        return ResponseEntity.ok(new ApiResponse<>(updated, "Product updated successfully", true));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Product deleted successfully", true));
    }
}
