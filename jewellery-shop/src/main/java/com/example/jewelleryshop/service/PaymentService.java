package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.Order;
import com.example.jewelleryshop.domain.Payment;
import com.example.jewelleryshop.dto.PaymentDTO;
import com.example.jewelleryshop.mapper.PaymentMapper;
import com.example.jewelleryshop.repository.OrderRepository;
import com.example.jewelleryshop.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PaymentService {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private PaymentMapper paymentMapper;

    public PaymentDTO createPayment(PaymentDTO paymentDTO) {
        Order order = orderRepository.findById(paymentDTO.getOrderId()).orElseThrow(() -> new RuntimeException("Order not found"));

        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setPaymentMethod(paymentDTO.getPaymentMethod());
        payment.setTransactionId(paymentDTO.getTransactionId());
        payment.setAmount(paymentDTO.getAmount());
        payment.setStatus(paymentDTO.getStatus());

        return paymentMapper.toDto(paymentRepository.save(payment));
    }
}
