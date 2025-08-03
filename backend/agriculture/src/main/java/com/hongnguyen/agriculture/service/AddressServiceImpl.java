package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.AddressDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.AddressEntity;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.AddressRepository;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class AddressServiceImpl implements AddressService {

    private final AddressRepository addressRepository;

    public AddressServiceImpl(AddressRepository addressRepository) {
        this.addressRepository = addressRepository;
    }

    @Override
    public Response getAddressById(long addressId) {
        Response response = new Response();
        try {
            Optional<AddressEntity> optionalAddressEntity = this.addressRepository.findById(addressId);
            if (optionalAddressEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Address id " + addressId + " not found");
            } else {
                AddressEntity addressEntity = optionalAddressEntity.get();
                AddressDTO addressDTO = EntityToDTOMapper.mapAddressEntityToAddressDTO(addressEntity);
                response.setAddress(addressDTO);
                response.setStatusCode(200);
                response.setMessage("Success get address by id");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get address by id: " + e.getMessage());
        }
        return response;
    }

//    @Override
//    public Response addAddress(AddressEntity addressEntity) {
//        Response response = new Response();
//        try {
//
//        } catch (Exception e) {
//            response.setStatusCode(500);
//            response.setMessage("Error add address : " + e.getMessage());
//        }
//        return response;
//    }
}
