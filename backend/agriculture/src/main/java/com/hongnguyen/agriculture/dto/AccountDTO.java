package com.hongnguyen.agriculture.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
@JsonIgnoreProperties(ignoreUnknown = true)
public class AccountDTO {

    private Long id;
    private String name;
    private String email;
    private String userName;
    private String phoneNumber;
    private String avatar;
    private String role;
    private LocalDateTime createAt;
    private LocalDateTime updateAt;
    private AddressDTO address;
    CartDTO cart;
}
