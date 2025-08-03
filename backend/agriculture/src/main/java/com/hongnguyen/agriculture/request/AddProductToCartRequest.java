package com.hongnguyen.agriculture.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AddProductToCartRequest {
    private long cartId;
    private long productId;
    private int quantity;
}
