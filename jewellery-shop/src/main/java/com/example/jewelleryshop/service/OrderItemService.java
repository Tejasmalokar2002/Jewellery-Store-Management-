package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.OrderItem;
import com.example.jewelleryshop.repository.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class OrderItemService {

    @Autowired
    private OrderItemRepository orderItemRepository;
}
