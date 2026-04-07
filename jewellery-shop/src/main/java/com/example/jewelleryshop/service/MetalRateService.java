package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.MetalRate;
import com.example.jewelleryshop.dto.MetalRateDTO;
import com.example.jewelleryshop.mapper.MetalRateMapper;
import com.example.jewelleryshop.repository.MetalRateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MetalRateService {

    @Autowired
    private MetalRateRepository metalRateRepository;

    @Autowired
    private MetalRateMapper metalRateMapper;

    public List<MetalRateDTO> getRates() {
        return metalRateRepository.findAll().stream().map(metalRateMapper::toDto).collect(Collectors.toList());
    }

    public MetalRateDTO updateRate(MetalRateDTO metalRateDTO) {
        MetalRate existingRate = metalRateRepository.findById(metalRateDTO.getId()).orElseThrow(() -> new RuntimeException("Metal rate not found"));
        existingRate.setRatePerGram(metalRateDTO.getRatePerGram());
        return metalRateMapper.toDto(metalRateRepository.save(existingRate));
    }
}
