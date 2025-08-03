package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.ImportBillEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface ImportBillRepository extends JpaRepository<ImportBillEntity, Long> {

    List<ImportBillEntity> findByAccountInCharge_Id(Long accountInChargeId);

    List<ImportBillEntity> findByProvider_Id(Integer providerId);

    // Lấy danh sách import bill theo tên nhà cung cấp gần đúng, không phân biệt hoa thường
    @Query("SELECT ib FROM ImportBillEntity ib " +
            "WHERE LOWER(ib.provider.name) LIKE LOWER(CONCAT('%', :providerName, '%'))")
    List<ImportBillEntity> findByProviderNameContainingIgnoreCase(@Param("providerName") String providerName);

    List<ImportBillEntity> findByCreateAtBetween(LocalDateTime startDay, LocalDateTime endDay);

    @Query("SELECT COALESCE(SUM(ib.totalPrice), 0) FROM ImportBillEntity ib WHERE ib.createAt BETWEEN :startOfWeek AND :endOfWeek")
    Long calculateTotalImportBillPriceOfWeek(@Param("startOfWeek") LocalDateTime startOfWeek,
                                             @Param("endOfWeek") LocalDateTime endOfWeek);

}
