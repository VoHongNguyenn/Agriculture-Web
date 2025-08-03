package com.hongnguyen.agriculture.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderBillItemDTO {
    private long id;
    private int quantity;
    private long salePriceOfProduct;
    private String productName;
    private String productImage;
    private String productUnit;
}
