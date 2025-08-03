package com.hongnguyen.agriculture.request;

import com.hongnguyen.agriculture.entity.AccountEntity;
import com.hongnguyen.agriculture.entity.AddressEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CreateAccountRequest {
    private AccountEntity accountEntity;
    private AddressEntity addressEntity;
}
