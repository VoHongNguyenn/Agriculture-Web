package com.hongnguyen.agriculture.request;

import com.hongnguyen.agriculture.entity.OrderBillEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateOrderBillRequest {
    private OrderBillEntity orderBillEntity;
    private long customerId;
    private long staffId;
    private List<CreateOrderBillItemRequest> createOrderBillItemRequestList;
}
