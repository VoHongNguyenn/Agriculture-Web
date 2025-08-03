package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.ProductEntity;
import com.hongnguyen.agriculture.request.AddProductToCartRequest;
import com.hongnguyen.agriculture.service.ProductService;
import jakarta.websocket.server.PathParam;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    @Autowired
    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("")
    public ResponseEntity<Response> getAllProduct() {
        Response response = this.productService.getALlProduct();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Response> getProductById(@PathVariable long id) {
        Response response = this.productService.getProductById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PostMapping("/addProduct/{categoryId}")
    public ResponseEntity<Response> addProduct(@RequestBody ProductEntity productEntity, @PathVariable Integer categoryId) {
        Response response = this.productService.addProduct(productEntity, categoryId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/updateProduct/{productId}/{categoryId}")
    public ResponseEntity<Response> updateProduct(@PathVariable Long productId,
                                                  @RequestBody ProductEntity productEntity,
                                                  @PathVariable Integer categoryId) {
        Response response = this.productService.updateProduct(productId, productEntity, categoryId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<Response> deleteProductById(@PathVariable Long id) {
        Response response = this.productService.deleteProductById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByNameContaining")
    public ResponseEntity<Response> findProductByNameContaining(@RequestParam("name") String name) {
        Response response = this.productService.findProductByNameContaining(name);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByCategoryId/{categoryId}")
    public ResponseEntity<Response> findProductByCategoryId(@PathVariable Integer categoryId) {
        Response response = this.productService.findProductByCategoryId(categoryId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PostMapping("/addProductToCart")
    public ResponseEntity<Response> addProductToCart(@RequestBody AddProductToCartRequest addProductToCartRequest) {
        Response response = this.productService.addProductToCart(addProductToCartRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getProductByCategoryName")
    public ResponseEntity<Response> getProductByCategoryName(@RequestParam("categoryName") String categoryName) {
        Response response = this.productService.findProductsByCategoryName(categoryName);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getTop10ProductOrderByPriceAsc")
    public ResponseEntity<Response> getTop10ProductOrderByPriceAsc() {
        // hàm lấy 10 sản phẩm có giá nhỏ nhất
        Response response = this.productService.findTop10ProductOrderByPriceAsc();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
