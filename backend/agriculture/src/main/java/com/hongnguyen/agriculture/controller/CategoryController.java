package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.CategoryEntity;
import com.hongnguyen.agriculture.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/categories")
public class CategoryController {
    private final CategoryService categoryService;

    @Autowired
    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @GetMapping("")
    public ResponseEntity<Response> getAllCategory() {
        Response response = this.categoryService.getALlCategory();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Response> getCategoryById(@PathVariable Integer id) {
        Response response = this.categoryService.getCategoryById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PostMapping("/addCategory")
    public ResponseEntity<Response> addCategory(@RequestBody CategoryEntity categoryEntity) {
        Response response = this.categoryService.addCategory(categoryEntity);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/updateCategory/{id}")
    public ResponseEntity<Response> updateCategoryById(@PathVariable Integer id, @RequestBody CategoryEntity categoryEntity) {
        Response response = this.categoryService.updateCategory(id, categoryEntity);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<Response> deleteCategoryById(@PathVariable Integer id) {
        Response response = this.categoryService.deleteCategoryById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getCategoryByName")
    public ResponseEntity<Response> getCategoryByName(@RequestParam String name) {
        Response response = this.categoryService.getCategoryByName(name);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
