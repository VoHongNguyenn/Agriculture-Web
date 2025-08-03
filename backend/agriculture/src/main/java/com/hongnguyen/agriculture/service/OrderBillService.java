package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.request.CreateOrderBillRequest;
import com.hongnguyen.agriculture.request.UpdateStatusOrderBillRequest;

import java.time.LocalDateTime;

public interface OrderBillService {
    Response getAllOrderBill();
    Response getOrderBillById(long orderBillId);
    Response getOrderBillByIdPlusOrderBillItems(long orderBillId);
    Response createOrderBill(CreateOrderBillRequest createOrderBillRequest);
    Response updateStatusOrderBill(UpdateStatusOrderBillRequest updateStatusOrderBillRequest);
    Response findOrderBillByDateRange(LocalDateTime startDate, LocalDateTime endDate);
    Response getOrderBillToday();
    Long calculateTotalRevenueOfWeek();
    Response getOrderBillsByCustomerId(long customerId);
    Response getOrderBillsOfCurrentWeek();
}
