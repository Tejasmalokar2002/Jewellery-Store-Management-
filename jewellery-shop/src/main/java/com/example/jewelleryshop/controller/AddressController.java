package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.AddressDTO;
import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.service.AddressService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/addresses")
public class AddressController {

    @Autowired
    private AddressService addressService;

    @PostMapping
    public ResponseEntity<ApiResponse<AddressDTO>> createAddress(@Valid @RequestBody AddressDTO addressDTO) {
        AddressDTO createdAddress = addressService.createAddress(addressDTO);
        return ResponseEntity.ok(new ApiResponse<>(createdAddress, "Address created successfully", true));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<AddressDTO>>> getAddresses() {
        List<AddressDTO> addresses = addressService.getAddresses();
        return ResponseEntity.ok(new ApiResponse<>(addresses, "Addresses retrieved successfully", true));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<AddressDTO>> updateAddress(@PathVariable Long id, @Valid @RequestBody AddressDTO addressDTO) {
        AddressDTO updatedAddress = addressService.updateAddress(id, addressDTO);
        return ResponseEntity.ok(new ApiResponse<>(updatedAddress, "Address updated successfully", true));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAddress(@PathVariable Long id) {
        addressService.deleteAddress(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Address deleted successfully", true));
    }

    @PutMapping("/{id}/default")
    public ResponseEntity<ApiResponse<AddressDTO>> setAsDefault(@PathVariable Long id) {
        AddressDTO address = addressService.setAsDefault(id);
        return ResponseEntity.ok(new ApiResponse<>(address, "Address set as default", true));
    }
}
