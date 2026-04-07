package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.domain.ProductReview;
import com.example.jewelleryshop.domain.User;
import com.example.jewelleryshop.dto.ProductReviewDTO;
import com.example.jewelleryshop.mapper.ProductReviewMapper;
import com.example.jewelleryshop.repository.ProductRepository;
import com.example.jewelleryshop.repository.ProductReviewRepository;
import com.example.jewelleryshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductReviewService {

    @Autowired
    private ProductReviewRepository productReviewRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductReviewMapper productReviewMapper;

    public ProductReviewDTO createReview(ProductReviewDTO reviewDTO) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepository.findById(reviewDTO.getProductId()).orElseThrow(() -> new RuntimeException("Product not found"));

        ProductReview review = new ProductReview();
        review.setUser(user);
        review.setProduct(product);
        review.setRating(reviewDTO.getRating());
        review.setReview(reviewDTO.getReview());

        return productReviewMapper.toDto(productReviewRepository.save(review));
    }

    public List<ProductReviewDTO> getReviews(Long productId) {
        return productReviewRepository.findAll().stream()
                .filter(review -> review.getProduct().getId().equals(productId))
                .map(productReviewMapper::toDto)
                .collect(Collectors.toList());
    }
}
