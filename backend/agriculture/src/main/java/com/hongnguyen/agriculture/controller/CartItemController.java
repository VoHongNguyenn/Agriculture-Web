package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.CartItemDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.service.CartItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cartItems")
public class CartItemController {

    private final CartItemService cartItemService;

    @Autowired
    public CartItemController(CartItemService cartItemService) {
        this.cartItemService = cartItemService;
    }

    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<Response> deleteCartItemById(@PathVariable Long id) {
        Response response = this.cartItemService.deleteCartItem(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/updateQuantity/{id}")
    public ResponseEntity<Response> updateCartItemQuantity(@PathVariable Long id, @RequestParam int quantity) {
        Response response = this.cartItemService.updateCartItemQuantity(id, quantity);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/increaseCartItemQuantity/{id}")
    public ResponseEntity<Response> increaseCartItemQuantity(@PathVariable Long id) {
        Response response = this.cartItemService.increaseCartItemQuantity(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/decreaseCartItemQuantity/{id}")
    public ResponseEntity<Response> decreaseCartItemQuantity(@PathVariable Long id) {
        Response response = this.cartItemService.decreaseCartItemQuantity(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getCartItemByCartItemIdList")
    public ResponseEntity<List<CartItemDTO>> getCartItemByCartItemIdList(
            @RequestParam("cartItemIds") List<Long> cartItemIds) {
        List<CartItemDTO> cartItemDTOList = this.cartItemService.getCartItemByCartItemIdList(cartItemIds);
        return ResponseEntity.ok(cartItemDTOList);
    }
}
