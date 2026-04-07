package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.ProductImageDTO;
import com.example.jewelleryshop.service.ProductImageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductImageController {

    @Autowired
    private ProductImageService productImageService;

    @PostMapping("/products/{id}/images")
    public ResponseEntity<ApiResponse<ProductImageDTO>> uploadImage(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        ProductImageDTO image = productImageService.saveImage(id, file);
        return ResponseEntity.ok(new ApiResponse<>(image, "Image uploaded successfully", true));
    }

    @GetMapping("/products/{id}/images")
    public ResponseEntity<ApiResponse<List<ProductImageDTO>>> getImages(@PathVariable Long id) {
        List<ProductImageDTO> images = productImageService.getImages(id);
        return ResponseEntity.ok(new ApiResponse<>(images, "Product images retrieved successfully", true));
    }

    @DeleteMapping("/images/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteImage(@PathVariable Long id) {
        productImageService.deleteImage(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Image deleted successfully", true));
    }
}
