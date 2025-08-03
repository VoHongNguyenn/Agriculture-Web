package com.hongnguyen.agriculture.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ImportBillItemDTO {
    private long id;
    private int quantity;
    private int importPrice;
    private String productName;
    private String productImage;
    private String productUnit;
}
