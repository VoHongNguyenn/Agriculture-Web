package com.hongnguyen.agriculture.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ImportBillDTO {
    private long id;
    private int totalPrice;
    private LocalDateTime createAt;
    private long accountInChargeId;
    private String accountInChargeName;
    private String accountInChargeAvatar;
    private int providerId;
    private String providerName;
    private String providerAvatar;
    private List<ImportBillItemDTO> importBillItemDTOList;
}
