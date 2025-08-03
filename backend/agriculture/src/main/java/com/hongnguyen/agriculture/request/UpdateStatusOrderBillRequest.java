package com.hongnguyen.agriculture.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UpdateStatusOrderBillRequest {
    private long orderBillId;
    private String status;
    private Long staffId;
}
