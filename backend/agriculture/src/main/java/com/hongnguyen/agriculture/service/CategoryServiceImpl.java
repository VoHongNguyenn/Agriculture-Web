package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.CategoryDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.CategoryEntity;
import com.hongnguyen.agriculture.entity.ProductEntity;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.CategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    @Autowired
    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public Response getALlCategory() {
        Response response = new Response();
        try {
            List<CategoryEntity> categoryEntityList = this.categoryRepository.findAll();
            if (categoryEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No category found");
            } else {
                List<CategoryDTO> categoryDTOList = EntityToDTOMapper.mapCategoryEntityListToCategoryDTOList(categoryEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get all category");
                response.setCategoryList(categoryDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get all category: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getCategoryById(int categoryId) {
        Response response = new Response();
        try {
            Optional<CategoryEntity> optionalCategoryEntity = this.categoryRepository.findById(categoryId);
            if (optionalCategoryEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Category id " + categoryId + " not found");
            } else {
                CategoryEntity categoryEntity = optionalCategoryEntity.get();
                CategoryDTO categoryDTO = EntityToDTOMapper.mapCategoryEntityToCategoryDTO(categoryEntity);
                response.setStatusCode(200);
                response.setMessage("Success get category by id");
                response.setCategory(categoryDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get category by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response addCategory(CategoryEntity categoryEntity) {
        Response response = new Response();
        try {
            if (this.isCategoryExistByName(categoryEntity.getCategoryName())) {
                response.setStatusCode(400);
                response.setMessage("Category name already exist");
            } else {
                categoryEntity.setProducts(null);
                categoryEntity.setStatus(true);
                CategoryEntity savedCategory = this.categoryRepository.save(categoryEntity);
                CategoryDTO categoryDTO = EntityToDTOMapper.mapCategoryEntityToCategoryDTO(savedCategory);
                response.setStatusCode(200);
                response.setMessage("Success add category");
                response.setCategory(categoryDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error add category: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateCategory(int categoryId, CategoryEntity newCategory) {
        Response response = new Response();
        try {
            Optional<CategoryEntity> optionalCategoryEntity = this.categoryRepository.findById(categoryId);
            if (optionalCategoryEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Category id " + categoryId + " not found");
            } else {
                CategoryEntity existCategory = optionalCategoryEntity.get();
                existCategory.setCategoryName(newCategory.getCategoryName());
                CategoryEntity updatedCategory = this.categoryRepository.save(existCategory);
                CategoryDTO categoryDTO = EntityToDTOMapper.mapCategoryEntityToCategoryDTO(updatedCategory);
                response.setStatusCode(200);
                response.setMessage("Success update category by id");
                response.setCategory(categoryDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error update category: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response deleteCategoryById(int categoryId) {
        Response response = new Response();
        try {
            Optional<CategoryEntity> optionalCategoryEntity = this.categoryRepository.findById(categoryId);
            if (optionalCategoryEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Category id " + categoryId + " not found");
            } else {
                CategoryEntity existCategory = optionalCategoryEntity.get();
                existCategory.setStatus(false);
                List<ProductEntity> productEntityList = existCategory.getProducts();
                if (!productEntityList.isEmpty()) {
                    productEntityList.forEach((productEntity -> productEntity.setStatus(false)));
                }
                existCategory.setProducts(productEntityList);
                CategoryEntity deletedCategory = this.categoryRepository.save(existCategory);
                response.setStatusCode(200);
                response.setMessage("Success delete category by id");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error delete category: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getCategoryByName(String name) {
        Response response = new Response();
        try {
            Optional<CategoryEntity> optionalCategoryEntity = this.categoryRepository.findByCategoryName(name);
            if (optionalCategoryEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Category not found");
            } else {
                CategoryEntity existCategory = optionalCategoryEntity.get();
                CategoryDTO categoryDTO = EntityToDTOMapper.mapCategoryEntityToCategoryDTO(existCategory);
                response.setStatusCode(200);
                response.setMessage("Success get category by name");
                response.setCategory(categoryDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get category by name: " + e.getMessage());
        }
        return response;
    }


    private boolean isCategoryExistByName(String name) {
        return this.categoryRepository.findByCategoryName(name).isPresent();
    }
}
