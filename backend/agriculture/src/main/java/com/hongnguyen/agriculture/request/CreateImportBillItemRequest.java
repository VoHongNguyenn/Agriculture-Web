package com.hongnguyen.agriculture.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateImportBillItemRequest {
    private int quantity;
    private int importPrice;
    private long productId;
}
