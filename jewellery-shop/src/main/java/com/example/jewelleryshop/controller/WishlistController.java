package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.WishlistDTO;
import com.example.jewelleryshop.service.WishlistService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    @Autowired
    private WishlistService wishlistService;

    @PostMapping("/{productId}")
    public ResponseEntity<ApiResponse<WishlistDTO>> addToWishlist(@PathVariable Long productId) {
        WishlistDTO addedItem = wishlistService.addToWishlist(productId);
        return ResponseEntity.ok(new ApiResponse<>(addedItem, "Product added to wishlist", true));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<WishlistDTO>>> getWishlist() {
        List<WishlistDTO> wishlistItems = wishlistService.getWishlist();
        return ResponseEntity.ok(new ApiResponse<>(wishlistItems, "Wishlist retrieved successfully", true));
    }

    @DeleteMapping("/{productId}")
    public ResponseEntity<ApiResponse<Void>> removeFromWishlist(@PathVariable Long productId) {
        wishlistService.removeFromWishlist(productId);
        return ResponseEntity.ok(new ApiResponse<>(null, "Product removed from wishlist", true));
    }
}
