package com.example.jewelleryshop.controller;

import com.example.jewelleryshop.dto.ApiResponse;
import com.example.jewelleryshop.domain.Category;
import com.example.jewelleryshop.dto.CategoryDTO;
import com.example.jewelleryshop.mapper.CategoryMapper;
import com.example.jewelleryshop.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {

    @Autowired
    private CategoryService categoryService;

    @Autowired
    private CategoryMapper categoryMapper;

    @GetMapping
    public ResponseEntity<ApiResponse<List<CategoryDTO>>> getCategories() {
        List<CategoryDTO> categories = categoryService.getCategories().stream().map(categoryMapper::toDto).collect(Collectors.toList());
        return ResponseEntity.ok(new ApiResponse<>(categories, "Categories fetched successfully", true));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<CategoryDTO>> createCategory(@RequestBody CategoryDTO categoryDTO) {
        Category category = categoryMapper.toEntity(categoryDTO);
        CategoryDTO created = categoryMapper.toDto(categoryService.createCategory(category));
        return ResponseEntity.ok(new ApiResponse<>(created, "Category created successfully", true));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<CategoryDTO>> updateCategory(@PathVariable Long id, @RequestBody CategoryDTO categoryDTO) {
        Category category = categoryMapper.toEntity(categoryDTO);
        CategoryDTO updated = categoryMapper.toDto(categoryService.updateCategory(id, category));
        return ResponseEntity.ok(new ApiResponse<>(updated, "Category updated successfully", true));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return ResponseEntity.ok(new ApiResponse<>(null, "Category deleted successfully", true));
    }
}
