package com.hongnguyen.agriculture.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ProviderDTO {
    private Integer id;
    private String name;
    private String image;
    private String numberPhone;
    private String address;
}
