package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.dto.OrderDTO;
import com.example.jewelleryshop.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/orders")
    public ResponseEntity<ApiResponse<OrderDTO>> createOrder(@Valid @RequestBody OrderDTO orderDTO) {
        OrderDTO createdOrder = orderService.createOrder(orderDTO);
        return ResponseEntity.ok(new ApiResponse<>(createdOrder, "Order created successfully", true));
    }

    @GetMapping("/orders")
    public ResponseEntity<ApiResponse<List<OrderDTO>>> getOrders() {
        List<OrderDTO> orders = orderService.getOrders();
        return ResponseEntity.ok(new ApiResponse<>(orders, "Orders retrieved successfully", true));
    }

    @GetMapping("/orders/{id}")
    public ResponseEntity<ApiResponse<OrderDTO>> getOrder(@PathVariable Long id) {
        OrderDTO order = orderService.getOrder(id);
        return ResponseEntity.ok(new ApiResponse<>(order, "Order retrieved successfully", true));
    }

    @GetMapping("/admin/orders")
    public ResponseEntity<ApiResponse<List<OrderDTO>>> getAllOrders() {
        List<OrderDTO> orders = orderService.getAllOrders();
        return ResponseEntity.ok(new ApiResponse<>(orders, "All orders retrieved successfully", true));
    }

    @PutMapping("/admin/orders/{id}/status")
    public ResponseEntity<ApiResponse<OrderDTO>> updateOrderStatus(@PathVariable Long id, @RequestBody String status) {
        OrderDTO updatedOrder = orderService.updateOrderStatus(id, status);
        return ResponseEntity.ok(new ApiResponse<>(updatedOrder, "Order status updated successfully", true));
    }

    @PutMapping("/orders/{id}/cancel")
    public ResponseEntity<ApiResponse<OrderDTO>> cancelOrder(@PathVariable Long id) {
        OrderDTO cancelledOrder = orderService.cancelOrder(id);
        return ResponseEntity.ok(new ApiResponse<>(cancelledOrder, "Order cancelled successfully", true));
    }

    @GetMapping("/orders/{id}/track")
    public ResponseEntity<ApiResponse<OrderDTO>> trackOrder(@PathVariable Long id) {
        OrderDTO trackedOrder = orderService.trackOrder(id);
        return ResponseEntity.ok(new ApiResponse<>(trackedOrder, "Order status retrieved", true));
    }

    @PutMapping("/admin/orders/{id}/ship")
    public ResponseEntity<ApiResponse<OrderDTO>> shipOrder(@PathVariable Long id) {
        OrderDTO shippedOrder = orderService.shipOrder(id);
        return ResponseEntity.ok(new ApiResponse<>(shippedOrder, "Order marked as shipped", true));
    }
}
