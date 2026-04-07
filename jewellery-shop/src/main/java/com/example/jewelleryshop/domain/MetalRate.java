package com.example.jewelleryshop.domain;

import com.example.jewelleryshop.common.MetalType;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "metal_rates")
public class MetalRate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    private MetalType metalType;

    private double ratePerGram;

    private Date updatedAt = new Date();
}
