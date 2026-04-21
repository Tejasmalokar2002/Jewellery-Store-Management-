package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.domain.User;
import com.example.jewelleryshop.domain.Wishlist;
import com.example.jewelleryshop.dto.WishlistDTO;
import com.example.jewelleryshop.mapper.WishlistMapper;
import com.example.jewelleryshop.repository.ProductRepository;
import com.example.jewelleryshop.repository.UserRepository;
import com.example.jewelleryshop.repository.WishlistRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class WishlistService {

    @Autowired
    private WishlistRepository wishlistRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private WishlistMapper wishlistMapper;

    public WishlistDTO addToWishlist(Long productId) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepository.findById(productId).orElseThrow(() -> new RuntimeException("Product not found"));

        Wishlist wishlist = new Wishlist();
        wishlist.setUser(user);
        wishlist.setProduct(product);

        return wishlistMapper.toDto(wishlistRepository.save(wishlist));
    }

    public List<WishlistDTO> getWishlist() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return wishlistRepository.findByUser(user).stream()
                .map(wishlistMapper::toDto)
                .collect(Collectors.toList());
    }

    public void removeFromWishlist(Long productId) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        Product product = productRepository.findById(productId).orElseThrow(() -> new RuntimeException("Product not found"));
        wishlistRepository.deleteByUserAndProduct(user, product);
    }
}
