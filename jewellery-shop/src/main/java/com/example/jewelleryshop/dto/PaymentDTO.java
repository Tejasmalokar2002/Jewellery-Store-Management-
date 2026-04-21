package com.example.jewelleryshop.dto;

import com.example.jewelleryshop.common.PaymentMethod;
import com.example.jewelleryshop.common.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PaymentDTO {
    private Long id;
    private Long orderId;
    private PaymentMethod paymentMethod;
    private String transactionId;
    private double amount;
    private PaymentStatus status;
}
