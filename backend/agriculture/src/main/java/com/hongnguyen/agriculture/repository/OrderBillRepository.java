package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.OrderBillEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderBillRepository extends JpaRepository<OrderBillEntity, Long> {

    // Tìm các OrderBill theo khoảng thời gian
    List<OrderBillEntity> findByCreateAtBetween(LocalDateTime startDateTime, LocalDateTime endDateTime);

    @Query("SELECT o FROM OrderBillEntity o WHERE o.createAt BETWEEN :start AND :end")
    List<OrderBillEntity> getOrderBillToday(@Param("start") LocalDateTime start,
                                            @Param("end") LocalDateTime end);

    @Query("SELECT COALESCE(SUM(o.totalPrice), 0) FROM OrderBillEntity o WHERE o.createAt BETWEEN :startOfWeek AND :endOfWeek")
    Long calculateTotalOrderBillPriceOfWeek(@Param("startOfWeek") LocalDateTime startOfWeek,
                                            @Param("endOfWeek") LocalDateTime endOfWeek);

    List<OrderBillEntity> findByCustomerId(Long customerId);
}
