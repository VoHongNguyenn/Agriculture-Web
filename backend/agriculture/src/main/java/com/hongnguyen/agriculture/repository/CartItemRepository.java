package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.CartItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItemEntity, Long> {

    Optional<CartItemEntity> findByCart_IdAndProduct_Id(Long cartId, Long productId);

    // Tìm danh sách CartItem theo danh sách id
    List<CartItemEntity> findByIdIn(List<Long> cartItemIds);
}
