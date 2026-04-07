package com.example.jewelleryshop.mapper;
import com.example.jewelleryshop.domain.Cart;
import com.example.jewelleryshop.dto.CartDTO;
import org.springframework.stereotype.Component;

@Component
public class CartMapper {

    public CartDTO toDto(Cart cart) {
        CartDTO dto = new CartDTO();
        dto.setId(cart.getId());
        dto.setUserId(cart.getUser().getId());
        dto.setProductId(cart.getProduct().getId());
        dto.setVariantId(cart.getVariant().getId());
        dto.setQuantity(cart.getQuantity());
        return dto;
    }

    public Cart toEntity(CartDTO dto) {
        Cart cart = new Cart();
        cart.setId(dto.getId());
        // User, Product, and Variant will be set in the service
        cart.setQuantity(dto.getQuantity());
        return cart;
    }
}
