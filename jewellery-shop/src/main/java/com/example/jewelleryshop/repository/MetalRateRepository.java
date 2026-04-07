package com.example.jewelleryshop.repository;

import com.example.jewelleryshop.domain.MetalRate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MetalRateRepository extends JpaRepository<MetalRate, Long> {
}
