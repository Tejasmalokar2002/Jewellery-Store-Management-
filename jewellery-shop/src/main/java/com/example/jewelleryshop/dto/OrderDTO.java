package com.example.jewelleryshop.dto;

import com.example.jewelleryshop.common.OrderStatus;
import com.example.jewelleryshop.common.PaymentStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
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

    @Min(value = 0, message = "Total amount cannot be negative")
    private double totalAmount;

    private OrderStatus status;
    private PaymentStatus paymentStatus;

    @NotEmpty(message = "Order must have at least one item")
    @Valid
    private List<OrderItemDTO> orderItems;
}
