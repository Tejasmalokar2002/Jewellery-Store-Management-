package com.example.jewelleryshop.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AddressDTO {
    private Long id;
    private Long userId;
    private String addressLine;
    private String city;
    private String state;
    private String postalCode;
    private String country;
}
