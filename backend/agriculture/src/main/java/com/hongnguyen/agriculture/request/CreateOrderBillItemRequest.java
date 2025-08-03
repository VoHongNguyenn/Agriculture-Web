package com.hongnguyen.agriculture.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateOrderBillItemRequest {
    private int quantity;
    private long salePriceOfProduct;
    private long productId;
}
