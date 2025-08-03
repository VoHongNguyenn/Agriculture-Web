package com.hongnguyen.agriculture.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Data
//@Builder
@JsonInclude(JsonInclude.Include.NON_NULL)
public class Response {

    private int statusCode;
    private String message;
//    private final LocalDateTime timestamp = LocalDateTime.now();

    private String token;
    private String role;
    private String expirationTime;

    private int totalPage;
    private long totalElement;

    private AddressDTO address;
    private AccountDTO account;
    private CategoryDTO category;
    private ProductDTO product;
    private OrderBillDTO orderBill;
    private ProviderDTO provider;
    private ImportBillDTO importBill;

    private List<AccountDTO> accountList;
    private List<CategoryDTO> categoryList;
    private List<ProductDTO> productList;
    private List<OrderBillDTO> orderBillList;
    private List<ProviderDTO> providerList;
    private List<ImportBillDTO> importBillList;

}
