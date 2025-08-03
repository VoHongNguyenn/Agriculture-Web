package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.ProductEntity;
import com.hongnguyen.agriculture.request.AddProductToCartRequest;

public interface ProductService {
    Response getALlProduct();

    Response getProductById(long productId);

    Response addProduct(ProductEntity productEntity, Integer categoryId);

    Response updateProduct(Long productId, ProductEntity productEntity, Integer categoryId);

    Response deleteProductById(Long productId);

    Response findProductByNameContaining(String name);

    Response findProductByCategoryId(int categoryId);

    Response addProductToCart(AddProductToCartRequest addProductToCartRequest);

    Response findProductsByCategoryName(String categoryName);

    Response findTop10ProductOrderByPriceAsc(); // hàm lấy ra 10 sản phẩm có giá thấp nhât

}
