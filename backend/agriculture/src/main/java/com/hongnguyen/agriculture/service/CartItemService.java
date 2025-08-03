package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.CartItemDTO;
import com.hongnguyen.agriculture.dto.Response;

import java.util.List;

public interface CartItemService {
    Response deleteCartItem(Long cartItemId);
    Response updateCartItemQuantity(Long cartItemId, int newQuantity);
    Response increaseCartItemQuantity(long cartItemId);
    Response decreaseCartItemQuantity(long cartItemId);
    List<CartItemDTO> getCartItemByCartItemIdList(List<Long> cartItemIds);
}
