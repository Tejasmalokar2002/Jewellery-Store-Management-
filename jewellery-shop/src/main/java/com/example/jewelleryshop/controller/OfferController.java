package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.domain.Offer;
import com.example.jewelleryshop.dto.OfferDTO;
import com.example.jewelleryshop.mapper.OfferMapper;
import com.example.jewelleryshop.service.OfferService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/offers")
public class OfferController {

    @Autowired
    private OfferService offerService;

    @Autowired
    private OfferMapper offerMapper;

    @GetMapping
    public ResponseEntity<ApiResponse<List<OfferDTO>>> getAllOffers() {
        List<OfferDTO> offers = offerService.getAllOffers().stream()
                .map(offerMapper::toDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(new ApiResponse<>(offers, "Offers retrieved successfully", true));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<OfferDTO>> getOffer(@PathVariable Long id) {
        OfferDTO offer = offerMapper.toDto(offerService.getOffer(id));
        return ResponseEntity.ok(new ApiResponse<>(offer, "Offer retrieved successfully", true));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<OfferDTO>> createOffer(@RequestBody OfferDTO offerDTO) {
        Offer offer = offerMapper.toEntity(offerDTO);
        OfferDTO created = offerMapper.toDto(offerService.createOffer(offer));
        return ResponseEntity.ok(new ApiResponse<>(created, "Offer created successfully", true));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<OfferDTO>> updateOffer(@PathVariable Long id, @RequestBody OfferDTO offerDTO) {
        Offer offer = offerMapper.toEntity(offerDTO);
        OfferDTO updated = offerMapper.toDto(offerService.updateOffer(id, offer));
        return ResponseEntity.ok(new ApiResponse<>(updated, "Offer updated successfully", true));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteOffer(@PathVariable Long id) {
        offerService.deleteOffer(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Offer deleted successfully", true));
    }
}
