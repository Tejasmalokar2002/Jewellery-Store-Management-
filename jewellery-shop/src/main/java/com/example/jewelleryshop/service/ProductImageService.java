package com.example.jewelleryshop.service;

import com.example.jewelleryshop.domain.Product;
import com.example.jewelleryshop.domain.ProductImage;
import com.example.jewelleryshop.dto.ProductImageDTO;
import com.example.jewelleryshop.mapper.ProductImageMapper;
import com.example.jewelleryshop.repository.ProductImageRepository;
import com.example.jewelleryshop.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductImageService {

    @Autowired
    private ProductImageRepository productImageRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private ProductImageMapper productImageMapper;

    public ProductImageDTO saveImage(Long productId, MultipartFile file) {
        Product product = productRepository.findById(productId).orElseThrow(() -> new RuntimeException("Product not found"));
        String fileName = fileStorageService.storeFile(file);

        ProductImage productImage = new ProductImage();
        productImage.setProduct(product);
        productImage.setImageUrl(fileName);

        return productImageMapper.toDto(productImageRepository.save(productImage));
    }

    public List<ProductImageDTO> getImages(Long productId) {
        return productImageRepository.findAll().stream()
                .filter(image -> image.getProduct().getId().equals(productId))
                .map(productImageMapper::toDto)
                .collect(Collectors.toList());
    }

    public void deleteImage(Long id) {
        productImageRepository.deleteById(id);
    }
}
