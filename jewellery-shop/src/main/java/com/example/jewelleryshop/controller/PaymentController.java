package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.PaymentDTO;
import com.example.jewelleryshop.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/process")
    public ResponseEntity<ApiResponse<PaymentDTO>> processPayment(@RequestBody PaymentDTO paymentDTO) {
        PaymentDTO payment = paymentService.processPayment(paymentDTO);
        return ResponseEntity.ok(new ApiResponse<>(payment, "Payment processed successfully", true));
    }

    @PostMapping("/refund/{id}")
    public ResponseEntity<ApiResponse<PaymentDTO>> processRefund(@PathVariable Long id) {
        PaymentDTO payment = paymentService.processRefund(id);
        return ResponseEntity.ok(new ApiResponse<>(payment, "Refund processed successfully", true));
    }

    @GetMapping("/methods")
    public ResponseEntity<ApiResponse<List<String>>> getPaymentMethods() {
        List<String> methods = paymentService.getPaymentMethods();
        return ResponseEntity.ok(new ApiResponse<>(methods, "Available payment methods retrieved", true));
    }
}
