package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.AddressDTO;
import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.service.AddressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/address")
public class AddressController {

    @Autowired
    private AddressService addressService;

    @PostMapping
    public ResponseEntity<ApiResponse<AddressDTO>> createAddress(@RequestBody AddressDTO addressDTO) {
        AddressDTO createdAddress = addressService.createAddress(addressDTO);
        return ResponseEntity.ok(new ApiResponse<>(createdAddress, "Address created successfully", true));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AddressDTO>>> getAddresses() {
        List<AddressDTO> addresses = addressService.getAddresses();
        return ResponseEntity.ok(new ApiResponse<>(addresses, "Addresses retrieved successfully", true));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<AddressDTO>> updateAddress(@PathVariable Long id, @RequestBody AddressDTO addressDTO) {
        AddressDTO updatedAddress = addressService.updateAddress(id, addressDTO);
        return ResponseEntity.ok(new ApiResponse<>(updatedAddress, "Address updated successfully", true));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAddress(@PathVariable Long id) {
        addressService.deleteAddress(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Address deleted successfully", true));
    }
}
