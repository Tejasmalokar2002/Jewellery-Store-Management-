package com.example.jewelleryshop.service;

import com.example.jewelleryshop.common.OrderStatus;
import com.example.jewelleryshop.domain.Order;
import com.example.jewelleryshop.domain.OrderItem;
import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.domain.ProductVariant;
import com.example.jewelleryshop.domain.User;
import com.example.jewelleryshop.dto.OrderDTO;
import com.example.jewelleryshop.mapper.OrderMapper;
import com.example.jewelleryshop.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private ProductVariantRepository productVariantRepository;

    @Autowired
    private OrderMapper orderMapper;

    public OrderDTO createOrder(OrderDTO orderDTO) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));

        Order order = new Order();
        order.setUser(user);
        order.setTotalAmount(orderDTO.getTotalAmount());
        order.setStatus(OrderStatus.PENDING);
        order.setPaymentStatus(com.example.jewelleryshop.common.PaymentStatus.PENDING);

        List<OrderItem> orderItems = orderDTO.getOrderItems().stream().map(itemDTO -> {
            OrderItem orderItem = new OrderItem();
            Product product = productRepository.findById(itemDTO.getProductId()).orElseThrow(() -> new RuntimeException("Product not found"));
            ProductVariant variant = productVariantRepository.findById(itemDTO.getVariantId()).orElseThrow(() -> new RuntimeException("Variant not found"));
            orderItem.setProduct(product);
            orderItem.setVariant(variant);
            orderItem.setQuantity(itemDTO.getQuantity());
            orderItem.setPrice(itemDTO.getPrice());
            orderItem.setOrder(order);
            return orderItem;
        }).collect(Collectors.toList());

        order.setOrderItems(orderItems);

        return orderMapper.toDto(orderRepository.save(order));
    }

    public List<OrderDTO> getOrders() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        return orderRepository.findAll().stream()
                .filter(order -> order.getUser().equals(user))
                .map(orderMapper::toDto)
                .collect(Collectors.toList());
    }

    public OrderDTO getOrder(Long id) {
        return orderMapper.toDto(orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found")));
    }

    public List<OrderDTO> getAllOrders() {
        return orderRepository.findAll().stream().map(orderMapper::toDto).collect(Collectors.toList());
    }

    public OrderDTO updateOrderStatus(Long id, String status) {
        Order order = orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(OrderStatus.valueOf(status));
        return orderMapper.toDto(orderRepository.save(order));
    }

    public OrderDTO cancelOrder(Long id) {
        Order order = orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
        if (order.getStatus() == OrderStatus.DELIVERED || order.getStatus() == OrderStatus.CANCELLED) {
            throw new RuntimeException("Order cannot be cancelled in its current state");
        }
        order.setStatus(OrderStatus.CANCELLED);
        return orderMapper.toDto(orderRepository.save(order));
    }

    public OrderDTO trackOrder(Long id) {
        return getOrder(id);
    }

    public OrderDTO shipOrder(Long id) {
        Order order = orderRepository.findById(id).orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(OrderStatus.SHIPPED);
        return orderMapper.toDto(orderRepository.save(order));
    }
}
