package com.example.jewelleryshop.mapper;

import com.example.jewelleryshop.domain.Offer;
import com.example.jewelleryshop.dto.OfferDTO;
import org.springframework.stereotype.Component;

@Component
public class OfferMapper {

    public OfferDTO toDto(Offer offer) {
        OfferDTO dto = new OfferDTO();
        dto.setId(offer.getId());
        dto.setTitle(offer.getTitle());
        dto.setDescription(offer.getDescription());
        dto.setDiscountPercentage(offer.getDiscountPercentage());
        dto.setStartDate(offer.getStartDate());
        dto.setEndDate(offer.getEndDate());
        dto.setStatus(offer.isStatus());
        return dto;
    }

    public Offer toEntity(OfferDTO dto) {
        Offer offer = new Offer();
        offer.setId(dto.getId());
        offer.setTitle(dto.getTitle());
        offer.setDescription(dto.getDescription());
        offer.setDiscountPercentage(dto.getDiscountPercentage());
        offer.setStartDate(dto.getStartDate());
        offer.setEndDate(dto.getEndDate());
        offer.setStatus(dto.isStatus());
        return offer;
    }
}
