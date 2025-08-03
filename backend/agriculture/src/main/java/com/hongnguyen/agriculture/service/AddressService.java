package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.AddressEntity;

public interface AddressService {
    Response getAddressById(long addressId);
//    Response addAddress(AddressEntity addressEntity);
}
