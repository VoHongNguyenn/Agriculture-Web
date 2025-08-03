package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.CartEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepository extends JpaRepository<CartEntity, Long> {
}
