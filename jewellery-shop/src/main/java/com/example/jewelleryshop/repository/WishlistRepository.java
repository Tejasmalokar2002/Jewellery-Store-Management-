package com.example.jewelleryshop.repository;

import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.domain.User;
import com.example.jewelleryshop.domain.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WishlistRepository extends JpaRepository<Wishlist, Long> {
    List<Wishlist> findByUser(User user);
    void deleteByUserAndProduct(User user, Product product);
}
