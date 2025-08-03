package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.CartItemDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.CartEntity;
import com.hongnguyen.agriculture.entity.CartItemEntity;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.CartItemRepository;
import com.hongnguyen.agriculture.repository.CartRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Service
public class CartItemServiceImpl implements CartItemService {

    private final CartItemRepository cartItemRepository;
    private final CartRepository cartRepository;

    @Autowired
    public CartItemServiceImpl(CartItemRepository cartItemRepository, CartRepository cartRepository) {
        this.cartItemRepository = cartItemRepository;
        this.cartRepository = cartRepository;
    }

//    @Override
//    public Response deleteCartItem(Long cartItemId) {
//        Response response = new Response();
//        try {
//            Optional<CartItemEntity> optionalCartItemEntity = this.cartItemRepository.findById(cartItemId);
//            if (optionalCartItemEntity.isEmpty()) {
//                response.setStatusCode(400);
//                response.setMessage("CartItem id " + cartItemId + " not found");
//            } else {
//                this.cartItemRepository.deleteById(cartItemId);
//                response.setStatusCode(200);
//                response.setMessage("Success delete cartItem by id");
//            }
//        } catch (Exception e) {
//            response.setStatusCode(500);
//            response.setMessage("Error delete cartItem: " + e.getMessage());
//        }
//        return response;
//    }

    @Override
    public Response deleteCartItem(Long cartItemId) {
        Response response = new Response();
        try {
            Optional<CartItemEntity> optionalCartItemEntity = this.cartItemRepository.findById(cartItemId);
            if (optionalCartItemEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("CartItem id " + cartItemId + " not found");
            } else {
                this.cartItemRepository.deleteById(cartItemId);
                CartItemEntity existCartItem = optionalCartItemEntity.get();
                CartEntity cartEntity = existCartItem.getCart();
                int newTotalCartQuantity = cartEntity.getTotalQuantity() - existCartItem.getQuantity();
                cartEntity.setTotalQuantity(newTotalCartQuantity);
                CartEntity savedCart = this.cartRepository.save(cartEntity);
                response.setStatusCode(200);
                response.setMessage("Success delete cartItem by id");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error delete cartItem: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateCartItemQuantity(Long cartItemId, int newQuantity) {
        Response response = new Response();
        try {
            Optional<CartItemEntity> optionalCartItemEntity = this.cartItemRepository.findById(cartItemId);
            if (optionalCartItemEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("CartItem id " + cartItemId + " not found");
            } else {
                CartItemEntity existCartItem = optionalCartItemEntity.get();
                existCartItem.setQuantity(newQuantity);
                CartItemEntity updatedCartItem = this.cartItemRepository.save(existCartItem);
                response.setStatusCode(200);
                response.setMessage("Success update cartItem quantity");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error update cartItem quantity: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response increaseCartItemQuantity(long cartItemId) {
        Response response = new Response();
        try {
            Optional<CartItemEntity> optionalCartItemEntity = this.cartItemRepository.findById(cartItemId);
            if (optionalCartItemEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("CartItem id " + cartItemId + " not found");
            } else {
                CartItemEntity existCartItem = optionalCartItemEntity.get();
                existCartItem.setQuantity(existCartItem.getQuantity() + 1);
                CartEntity cartEntity = existCartItem.getCart();
                cartEntity.setTotalQuantity(cartEntity.getTotalQuantity() + 1);
                CartItemEntity savedCartItem = this.cartItemRepository.save(existCartItem);
                CartEntity savedCart = this.cartRepository.save(cartEntity);
                response.setStatusCode(200);
                response.setMessage("Success increase cartItem quantity");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error increase cartItem quantity: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response decreaseCartItemQuantity(long cartItemId) {
        Response response = new Response();
        try {
            Optional<CartItemEntity> optionalCartItemEntity = this.cartItemRepository.findById(cartItemId);
            if (optionalCartItemEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("CartItem id " + cartItemId + " not found");
            } else {
                CartItemEntity existCartItem = optionalCartItemEntity.get();
                if (existCartItem.getQuantity() > 1) {
                    existCartItem.setQuantity(existCartItem.getQuantity() - 1);
                    CartEntity cartEntity = existCartItem.getCart();
                    cartEntity.setTotalQuantity(cartEntity.getTotalQuantity() - 1);
                    CartItemEntity savedCartItem = this.cartItemRepository.save(existCartItem);
                    CartEntity savedCart = this.cartRepository.save(cartEntity);
                } else {
                    // nếu cartItemQuantity = 1 -> xoá cartItem đó
                    this.cartItemRepository.deleteById(cartItemId);
                    CartEntity cartEntity = existCartItem.getCart();
                    cartEntity.setTotalQuantity(cartEntity.getTotalQuantity() - 1);
                    CartItemEntity savedCartItem = this.cartItemRepository.save(existCartItem);
                    CartEntity savedCart = this.cartRepository.save(cartEntity);
                }
                response.setStatusCode(200);
                response.setMessage("Success increase cartItem quantity");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error decrease cartItem quantity: " + e.getMessage());
        }
        return response;
    }

    @Override
    public List<CartItemDTO> getCartItemByCartItemIdList(List<Long> cartItemIds) {
        List<CartItemEntity> cartItemEntityList = this.cartItemRepository.findByIdIn(cartItemIds);
        if (!cartItemEntityList.isEmpty()) {
            List<CartItemDTO> cartItemDTOList = EntityToDTOMapper.mapCartItemEntityListToCartItemDTOList(cartItemEntityList);
            return cartItemDTOList;
        }
        return null;
    }

}
