package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.CartDTO;
import com.example.jewelleryshop.service.CartService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    @PostMapping("/add")
    public ResponseEntity<ApiResponse<CartDTO>> addToCart(@Valid @RequestBody CartDTO cartDTO) {
        CartDTO addedItem = cartService.addToCart(cartDTO);
        return ResponseEntity.ok(new ApiResponse<>(addedItem, "Item added to cart", true));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CartDTO>>> getCart() {
        List<CartDTO> cartItems = cartService.getCart();
        return ResponseEntity.ok(new ApiResponse<>(cartItems, "Cart retrieved successfully", true));
    }

    @PutMapping("/update")
    public ResponseEntity<ApiResponse<CartDTO>> updateCart(@Valid @RequestBody CartDTO cartDTO) {
        CartDTO updatedItem = cartService.updateCart(cartDTO);
        return ResponseEntity.ok(new ApiResponse<>(updatedItem, "Cart updated successfully", true));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> removeFromCart(@PathVariable Long id) {
        cartService.removeFromCart(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Item removed from cart", true));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<ApiResponse<Void>> clearCart() {
        cartService.clearCart();
        return ResponseEntity.ok(new ApiResponse<>(null, "Cart cleared successfully", true));
    }
}
