package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.ProductReviewDTO;
import com.example.jewelleryshop.service.ProductReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductReviewController {

    @Autowired
    private ProductReviewService productReviewService;

    @PostMapping("/reviews")
    public ResponseEntity<ApiResponse<ProductReviewDTO>> createReview(@RequestBody ProductReviewDTO reviewDTO) {
        ProductReviewDTO review = productReviewService.createReview(reviewDTO);
        return ResponseEntity.ok(new ApiResponse<>(review, "Review submitted successfully", true));
    }

    @GetMapping("/products/{id}/reviews")
    public ResponseEntity<ApiResponse<List<ProductReviewDTO>>> getReviews(@PathVariable Long id) {
        List<ProductReviewDTO> reviews = productReviewService.getReviews(id);
        return ResponseEntity.ok(new ApiResponse<>(reviews, "Product reviews retrieved successfully", true));
    }
}
