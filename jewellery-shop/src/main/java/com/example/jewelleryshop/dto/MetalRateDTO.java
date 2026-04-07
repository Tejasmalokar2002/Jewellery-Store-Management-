package com.example.jewelleryshop.dto;

import com.example.jewelleryshop.common.MetalType;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MetalRateDTO {
    private Long id;
    private MetalType metalType;
    private double ratePerGram;
}
