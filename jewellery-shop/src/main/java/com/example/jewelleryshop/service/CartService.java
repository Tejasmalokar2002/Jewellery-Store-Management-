package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.Cart;
import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.domain.ProductVariant;
import com.example.jewelleryshop.domain.User;
import com.example.jewelleryshop.dto.CartDTO;
import com.example.jewelleryshop.mapper.CartMapper;
import com.example.jewelleryshop.repository.CartRepository;
import com.example.jewelleryshop.repository.ProductRepository;
import com.example.jewelleryshop.repository.ProductVariantRepository;
import com.example.jewelleryshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductVariantRepository productVariantRepository;

    @Autowired
    private CartMapper cartMapper;

    public CartDTO addToCart(CartDTO cartDTO) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepository.findById(cartDTO.getProductId()).orElseThrow(() -> new RuntimeException("Product not found"));
        ProductVariant variant = productVariantRepository.findById(cartDTO.getVariantId()).orElseThrow(() -> new RuntimeException("Variant not found"));

        Cart cart = new Cart();
        cart.setUser(user);
        cart.setProduct(product);
        cart.setVariant(variant);
        cart.setQuantity(cartDTO.getQuantity());

        return cartMapper.toDto(cartRepository.save(cart));
    }

    public List<CartDTO> getCart() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return cartRepository.findByUser(user).stream()
                .map(cartMapper::toDto)
                .collect(Collectors.toList());
    }

    public CartDTO updateCart(CartDTO cartDTO) {
        Cart existingCart = cartRepository.findById(cartDTO.getId()).orElseThrow(() -> new RuntimeException("Cart item not found"));
        existingCart.setQuantity(cartDTO.getQuantity());
        return cartMapper.toDto(cartRepository.save(existingCart));
    }

    public void removeFromCart(Long id) {
        cartRepository.deleteById(id);
    }

    public void clearCart() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        cartRepository.deleteByUser(user);
    }
}
