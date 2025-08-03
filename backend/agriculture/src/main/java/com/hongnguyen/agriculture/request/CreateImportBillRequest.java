package com.hongnguyen.agriculture.request;

import com.hongnguyen.agriculture.entity.ImportBillEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateImportBillRequest {
    private long accountInChargeId;
    private int providerId;
    private ImportBillEntity importBillEntity;
    private List<CreateImportBillItemRequest> createImportBillItemRequestList;
}
