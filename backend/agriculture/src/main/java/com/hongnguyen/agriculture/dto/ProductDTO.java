package com.hongnguyen.agriculture.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ProductDTO {
    private Long id;
    private String productName;
    private String image;
    private long price;
    private int quantity;
    private String unit;
    private String description;
    private LocalDateTime createAt;
    private LocalDateTime updateAt;
    private String categoryName;
}
