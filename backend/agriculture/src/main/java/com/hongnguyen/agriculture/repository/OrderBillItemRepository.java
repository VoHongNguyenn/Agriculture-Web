package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.OrderBillItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderBillItemRepository extends JpaRepository<OrderBillItemEntity, Long> {
}
