package com.hongnguyen.agriculture.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import com.hongnguyen.agriculture.enums.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class OrderBillDTO {
    private long id;
    private OrderStatus status;
    private long totalPrice;
    private LocalDateTime createAt;
    private long customerId;
    private String customerName;
    private String customerAvatar;
    private Long staffId;
    private String staffName;
    private String staffAvatar;
    private List<OrderBillItemDTO> orderBillItemDTOList;

}
