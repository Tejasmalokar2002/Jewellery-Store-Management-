package com.example.jewelleryshop.dto;

import com.example.jewelleryshop.common.OrderStatus;
import com.example.jewelleryshop.common.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderDTO {
    private Long id;
    private Long userId;
    private double totalAmount;
    private OrderStatus status;
    private PaymentStatus paymentStatus;
    private List<OrderItemDTO> orderItems;
}
