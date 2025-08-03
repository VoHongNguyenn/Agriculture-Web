package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.service.AddressService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/addresses")
public class AddressController {
    private final AddressService addressService;

    public AddressController(AddressService addressService) {
        this.addressService = addressService;
    }

    @GetMapping("/{addressId}")
    public ResponseEntity<Response> getAddressById(@PathVariable Long addressId) {
        Response response = this.addressService.getAddressById(addressId);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
