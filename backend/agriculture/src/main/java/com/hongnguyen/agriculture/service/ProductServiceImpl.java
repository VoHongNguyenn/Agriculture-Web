package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.ProductDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.CartEntity;
import com.hongnguyen.agriculture.entity.CartItemEntity;
import com.hongnguyen.agriculture.entity.CategoryEntity;
import com.hongnguyen.agriculture.entity.ProductEntity;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.CartItemRepository;
import com.hongnguyen.agriculture.repository.CartRepository;
import com.hongnguyen.agriculture.repository.CategoryRepository;
import com.hongnguyen.agriculture.repository.ProductRepository;
import com.hongnguyen.agriculture.request.AddProductToCartRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;

    @Autowired
    public ProductServiceImpl(ProductRepository productRepository, CategoryRepository categoryRepository,
                              CartRepository cartRepository, CartItemRepository cartItemRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
    }

//    @Override
//    public Response getALlProduct() {
//        Response response = new Response();
//        try {
//            List<ProductEntity> productEntityList = this.productRepository.findAll();
//            if (productEntityList.isEmpty()) {
//                response.setStatusCode(400);
//                response.setMessage("No product found");
//            } else {
//                List<ProductDTO> productDTOList = EntityToDTOMapper.mapProductEntityListToProductDTOList(productEntityList);
//                response.setStatusCode(200);
//                response.setMessage("Success get all product");
//                response.setProductList(productDTOList);
//            }
//        } catch (Exception e) {
//            response.setStatusCode(500);
//            response.setMessage("Error get all product: " + e.getMessage());
//        }
//        return response;
//    }

    @Override
    public Response getALlProduct() {
        Response response = new Response();
        try {
            List<ProductEntity> productEntityList = this.productRepository.findByStatusTrue();
            if (productEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No product found");
            } else {
                List<ProductDTO> productDTOList = EntityToDTOMapper.mapProductEntityListToProductDTOList(productEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get all product");
                response.setProductList(productDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get all product: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getProductById(long productId) {
        Response response = new Response();
        try {
            Optional<ProductEntity> optionalProductEntity = this.productRepository.findById(productId);
            if (optionalProductEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Product id " + productId + " not found");
            } else {
                ProductEntity existProduct = optionalProductEntity.get();
                ProductDTO productDTO = EntityToDTOMapper.mapProductEntityToProductDTO(existProduct);
                response.setStatusCode(200);
                response.setMessage("Success get product by id");
                response.setProduct(productDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get all product: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response addProduct(ProductEntity productEntity, Integer categoryId) {
        Response response = new Response();
        try {
            Optional<CategoryEntity> optionalCategoryEntity = this.categoryRepository.findById(categoryId);
            if (optionalCategoryEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Category id " + categoryId + " not found");
            } else {
                CategoryEntity existCategory = optionalCategoryEntity.get();
                productEntity.setCategory(existCategory);
                productEntity.setStatus(true);
//                productEntity.setQuantity(0);
                ProductEntity savedProduct = this.productRepository.save(productEntity);
                ProductDTO productDTO = EntityToDTOMapper.mapProductEntityToProductDTO(savedProduct);
                response.setStatusCode(200);
                response.setMessage("Success add product");
                response.setProduct(productDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error add product: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateProduct(Long productId, ProductEntity productEntity, Integer categoryId) {
        Response response = new Response();
        try {
            Optional<ProductEntity> optionalProductEntity = this.productRepository.findById(productId);
            if (optionalProductEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Product id " + productId + " not found");
            } else {
                Optional<CategoryEntity> optionalCategoryEntity = this.categoryRepository.findById(categoryId);
                if (optionalCategoryEntity.isEmpty()) {
                    response.setStatusCode(400);
                    response.setMessage("Category id " + categoryId + " not found");
                } else {
                    ProductEntity existProduct = optionalProductEntity.get();
                    CategoryEntity existCategory = optionalCategoryEntity.get();
                    existProduct.setCategory(existCategory);
                    existProduct.setProductName(productEntity.getProductName());
                    existProduct.setImage(productEntity.getImage());
                    existProduct.setPrice(productEntity.getPrice());
                    existProduct.setQuantity(productEntity.getQuantity());
                    existProduct.setUnit(productEntity.getUnit());
                    existProduct.setDescription(productEntity.getDescription());
                    ProductEntity updatedProduct = this.productRepository.save(existProduct);
                    ProductDTO productDTO = EntityToDTOMapper.mapProductEntityToProductDTO(updatedProduct);
                    response.setStatusCode(200);
                    response.setMessage("Success update product");
                    response.setProduct(productDTO);
                }
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error update product: " + e.getMessage());
        }

        return response;
    }

    @Override
    public Response deleteProductById(Long productId) {
        Response response = new Response();
        try {
            Optional<ProductEntity> optionalProductEntity = this.productRepository.findById(productId);
            if (optionalProductEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Product id " + productId + " not found");
            } else {
                ProductEntity existProduct = optionalProductEntity.get();
                existProduct.setStatus(false);
                ProductEntity deletedProduct = this.productRepository.save(existProduct);
                response.setStatusCode(200);
                response.setMessage("Success delete product by id");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error delete product by: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findProductByNameContaining(String name) {
        Response response = new Response();
        try {
            List<ProductEntity> productEntityList = this.productRepository.findByProductNameContaining(name);
            if (productEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No product found");
            } else {
                List<ProductDTO> productDTOList = EntityToDTOMapper.mapProductEntityListToProductDTOList(productEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find product by name containing");
                response.setProductList(productDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error find product by name containing: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findProductByCategoryId(int categoryId) {
        Response response = new Response();
        try {
            List<ProductEntity> productEntityList = this.productRepository.findByCategoryId(categoryId);
            if (productEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No product found");
            } else {
                List<ProductDTO> productDTOList = EntityToDTOMapper.mapProductEntityListToProductDTOList(productEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find product by category id");
                response.setProductList(productDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error find product by name containing: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response addProductToCart(AddProductToCartRequest addProductToCartRequest) {
        Response response = new Response();
        try {
            Optional<ProductEntity> optionalProductEntity = this.productRepository.findById(addProductToCartRequest.getProductId());
            Optional<CartEntity> optionalCartEntity = this.cartRepository.findById(addProductToCartRequest.getCartId());
            if (optionalProductEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Product id " + addProductToCartRequest.getProductId() + " not found");
            } else if (optionalCartEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Cart id " + addProductToCartRequest.getCartId() + " not found");
            } else {
                ProductEntity existProduct = optionalProductEntity.get();
                CartEntity existCart = optionalCartEntity.get();
                // kiểm tra xem sản phẩn myaf đã có trong giỏ hàng hay chưa
                // nếu chưa thì thêm mới
                // nêu đã tồn tại thì tăng số lượng lên
                Optional<CartItemEntity> optionalCartItemEntity = this.cartItemRepository.findByCart_IdAndProduct_Id(addProductToCartRequest.getCartId(), addProductToCartRequest.getProductId());
                if (optionalCartItemEntity.isEmpty()) {
                    CartItemEntity cartItemEntity = new CartItemEntity();
                    cartItemEntity.setCart(existCart);
                    cartItemEntity.setProduct(existProduct);
                    cartItemEntity.setQuantity(addProductToCartRequest.getQuantity());
                    this.cartItemRepository.save(cartItemEntity);
                } else {
                    CartItemEntity existCartItem = optionalCartItemEntity.get();
                    existCartItem.setQuantity(existCartItem.getQuantity() + addProductToCartRequest.getQuantity());
                    this.cartItemRepository.save(existCartItem);
                }
                // cập nhật lại số lượng sản phẩm có trong giỏ hàng
                existCart.setTotalQuantity(existCart.getTotalQuantity() + addProductToCartRequest.getQuantity());
                CartEntity updatedCart = this.cartRepository.save(existCart);
                response.setStatusCode(200);
                response.setMessage("Success add product to cart");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error add product to cart: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findProductsByCategoryName(String categoryName) {
        Response response = new Response();
        try {
            Optional<CategoryEntity> optionalCategoryEntity = this.categoryRepository.findByCategoryName(categoryName);
            if (optionalCategoryEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Category name not found");
            } else {
                CategoryEntity existCategory = optionalCategoryEntity.get();
                List<ProductEntity> productEntityList = this.productRepository.findByCategoryId(existCategory.getId());
                if (productEntityList.isEmpty()) {
                    response.setStatusCode(400);
                    response.setMessage("No product found with category name " + categoryName);
                } else {
                    List<ProductDTO> productDTOList = EntityToDTOMapper.mapProductEntityListToProductDTOList(productEntityList);
                    response.setStatusCode(200);
                    response.setMessage("Success get product by ");
                    response.setProductList(productDTOList);
                }
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get product by category name: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findTop10ProductOrderByPriceAsc() {
        Response response = new Response();
        try {
            List<ProductEntity> productEntityList = this.productRepository.findTop10ByStatusTrueOrderByPriceAsc();
            if (productEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No product found");
            } else {
                List<ProductDTO> productDTOList = EntityToDTOMapper.mapProductEntityListToProductDTOList(productEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get top 10 product has min price");
                response.setProductList(productDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get top 10 product has min price: " + e.getMessage());
        }
        return response;
    }
}
