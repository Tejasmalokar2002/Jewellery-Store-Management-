package com.example.jewelleryshop.service;

import com.example.jewelleryshop.dto.DashboardDTO;
import com.example.jewelleryshop.repository.OrderRepository;
import com.example.jewelleryshop.repository.ProductRepository;
import com.example.jewelleryshop.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private UserRepository userRepository;

    public DashboardDTO getDashboard() {
        long totalProducts = productRepository.count();
        long totalOrders = orderRepository.count();
        long totalCustomers = userRepository.count();
        double totalRevenue = orderRepository.findAll().stream().mapToDouble(order -> order.getTotalAmount()).sum();

        return new DashboardDTO(totalProducts, totalOrders, totalCustomers, totalRevenue);
    }
}
