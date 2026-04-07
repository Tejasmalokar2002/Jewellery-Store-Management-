package com.example.jewelleryshop.mapper;

import com.example.jewelleryshop.domain.ProductReview;
import com.example.jewelleryshop.dto.ProductReviewDTO;
import org.springframework.stereotype.Component;

@Component
public class ProductReviewMapper {

    public ProductReviewDTO toDto(ProductReview review) {
        ProductReviewDTO dto = new ProductReviewDTO();
        dto.setId(review.getId());
        dto.setProductId(review.getProduct().getId());
        dto.setUserId(review.getUser().getId());
        dto.setRating(review.getRating());
        dto.setReview(review.getReview());
        return dto;
    }

    public ProductReview toEntity(ProductReviewDTO dto) {
        ProductReview review = new ProductReview();
        review.setId(dto.getId());
        // Product and User will be set in the service
        review.setRating(dto.getRating());
        review.setReview(dto.getReview());
        return review;
    }
}
