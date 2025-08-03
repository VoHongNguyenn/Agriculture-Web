package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.request.CreateImportBillRequest;

import java.time.LocalDateTime;

public interface ImportBillService {
    Response getAllImportBill();

    Response getImportBillById(long importBillId);

    Response getImportBillByIdPlusImportBillItemList(long importBillId);

    Response createImportBill(CreateImportBillRequest createImportBillRequest);

    Response getImportBillByAccountInCharge(Long accountInChargeId);

    Response getImportBillByProviderId(Integer providerId);

    Response findImportBillByProviderName(String name);

    Response findImportBillByRange(LocalDateTime startDay, LocalDateTime endDay);

    long calculateTotalImportPriceOfWeek();
}
