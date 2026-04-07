package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.MetalRateDTO;
import com.example.jewelleryshop.service.MetalRateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class MetalRateController {

    @Autowired
    private MetalRateService metalRateService;

    @GetMapping("/rates")
    public ResponseEntity<ApiResponse<List<MetalRateDTO>>> getRates() {
        List<MetalRateDTO> rates = metalRateService.getRates();
        return ResponseEntity.ok(new ApiResponse<>(rates, "Metal rates retrieved successfully", true));
    }

    @PutMapping("/admin/rates")
    public ResponseEntity<ApiResponse<MetalRateDTO>> updateRate(@RequestBody MetalRateDTO metalRateDTO) {
        MetalRateDTO updatedRate = metalRateService.updateRate(metalRateDTO);
        return ResponseEntity.ok(new ApiResponse<>(updatedRate, "Metal rate updated successfully", true));
    }
}
