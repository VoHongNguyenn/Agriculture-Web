package com.hongnguyen.agriculture.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CartItemDTO {
    private long id;
    // thêm productId
    private Long productId;
    private String productName;
    private String productImage;
    private long productPrice;
    private int quantity;
}
