package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.domain.ProductVariant;
import com.example.jewelleryshop.repository.ProductRepository;
import com.example.jewelleryshop.repository.ProductVariantRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProductVariantService {

    @Autowired
    private ProductVariantRepository productVariantRepository;

    @Autowired
    private ProductRepository productRepository;

    public ProductVariant createVariant(Long productId, ProductVariant variant) {
        Product product = productRepository.findById(productId).orElseThrow(() -> new RuntimeException("Product not found"));
        variant.setProduct(product);
        return productVariantRepository.save(variant);
    }

    public ProductVariant updateVariant(Long id, ProductVariant variant) {
        ProductVariant existingVariant = productVariantRepository.findById(id).orElseThrow(() -> new RuntimeException("Variant not found"));
        existingVariant.setWeight(variant.getWeight());
        existingVariant.setPrice(variant.getPrice());
        existingVariant.setMakingCharges(variant.getMakingCharges());
        existingVariant.setStoneCharges(variant.getStoneCharges());
        return productVariantRepository.save(existingVariant);
    }

    public void deleteVariant(Long id) {
        productVariantRepository.deleteById(id);
    }
}
