package com.example.jewelleryshop.mapper;

import com.example.jewelleryshop.domain.MetalRate;
import com.example.jewelleryshop.dto.MetalRateDTO;
import org.springframework.stereotype.Component;

@Component
public class MetalRateMapper {

    public MetalRateDTO toDto(MetalRate metalRate) {
        MetalRateDTO dto = new MetalRateDTO();
        dto.setId(metalRate.getId());
        dto.setMetalType(metalRate.getMetalType());
        dto.setRatePerGram(metalRate.getRatePerGram());
        return dto;
    }

    public MetalRate toEntity(MetalRateDTO dto) {
        MetalRate metalRate = new MetalRate();
        metalRate.setId(dto.getId());
        metalRate.setMetalType(dto.getMetalType());
        metalRate.setRatePerGram(dto.getRatePerGram());
        return metalRate;
    }
}
