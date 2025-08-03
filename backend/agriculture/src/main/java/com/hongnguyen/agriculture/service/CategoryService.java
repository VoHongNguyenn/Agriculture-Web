package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.CategoryEntity;

public interface CategoryService {
    Response getALlCategory();
    Response getCategoryById(int categoryId);
    Response addCategory(CategoryEntity categoryEntity);
    Response updateCategory(int categoryId, CategoryEntity newCategory);
    Response deleteCategoryById(int categoryId);
    Response getCategoryByName(String name);

}
