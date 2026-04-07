package com.example.jewelleryshop.mapper;

import com.example.jewelleryshop.domain.Wishlist;
import com.example.jewelleryshop.dto.WishlistDTO;
import org.springframework.stereotype.Component;

@Component
public class WishlistMapper {

    public WishlistDTO toDto(Wishlist wishlist) {
        WishlistDTO dto = new WishlistDTO();
        dto.setId(wishlist.getId());
        dto.setUserId(wishlist.getUser().getId());
        dto.setProductId(wishlist.getProduct().getId());
        return dto;
    }

    public Wishlist toEntity(WishlistDTO dto) {
        Wishlist wishlist = new Wishlist();
        wishlist.setId(dto.getId());
        // User and Product will be set in the service
        return wishlist;
    }
}
