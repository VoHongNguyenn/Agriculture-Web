package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.ProviderDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.ProviderEntity;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.ProviderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProviderServiceImpl implements ProviderService {

    private final ProviderRepository providerRepository;

    @Autowired
    public ProviderServiceImpl(ProviderRepository providerRepository) {
        this.providerRepository = providerRepository;
    }

//    @Override
//    public Response getAllProvider() {
//        Response response = new Response();
//        try {
//            List<ProviderEntity> providerEntityList = this.providerRepository.findAll();
//            if (providerEntityList.isEmpty()) {
//                response.setStatusCode(400);
//                response.setMessage("No provider found");
//            } else {
//                List<ProviderDTO> providerDTOList = EntityToDTOMapper.mapProviderEntityListToProviderDTOList(providerEntityList);
//                response.setStatusCode(200);
//                response.setMessage("Success get all provider");
//                response.setProviderList(providerDTOList);
//            }
//        } catch (Exception e) {
//            response.setStatusCode(500);
//            response.setMessage("Error get all provider: " + e.getMessage());
//        }
//        return response;
//    }

    @Override
    public Response getAllProvider() {
        Response response = new Response();
        try {
            List<ProviderEntity> providerEntityList = this.providerRepository.findByStatusTrue();
            if (providerEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No provider found");
            } else {
                List<ProviderDTO> providerDTOList = EntityToDTOMapper.mapProviderEntityListToProviderDTOList(providerEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get provider by status true");
                response.setProviderList(providerDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get all provider: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getProviderById(int providerId) {
        Response response = new Response();
        try {
            Optional<ProviderEntity> optionalProviderEntity = this.providerRepository.findById(providerId);
            if (optionalProviderEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Provider id " + providerId + " not found");
            } else {
                ProviderEntity existProvider = optionalProviderEntity.get();
                ProviderDTO providerDTO = EntityToDTOMapper.mapProviderEntityToProviderDTO(existProvider);
                response.setStatusCode(200);
                response.setMessage("Success get provider by id");
                response.setProvider(providerDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get provider by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response addProvider(ProviderEntity providerEntity) {
        Response response = new Response();
        try {
            if (this.isProviderExistByName(providerEntity.getName())) {
                response.setStatusCode(400);
                response.setMessage("Provider name already exist");
            } else {
                providerEntity.setStatus(true);
                ProviderEntity savedProvider = this.providerRepository.save(providerEntity);
                ProviderDTO providerDTO = EntityToDTOMapper.mapProviderEntityToProviderDTO(savedProvider);
                response.setStatusCode(200);
                response.setMessage("Success add provider");
                response.setProvider(providerDTO);
            }

        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error add provider: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response deleteProviderById(int providerId) {
        Response response = new Response();
        try {
            Optional<ProviderEntity> optionalProviderEntity = this.providerRepository.findById(providerId);
            if (optionalProviderEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Provider id " + providerId + " not found");
            } else {
                ProviderEntity existProvider = optionalProviderEntity.get();
                existProvider.setStatus(false);
                ProviderEntity deletedProvider = this.providerRepository.save(existProvider);
                response.setStatusCode(200);
                response.setMessage("Success delete provider by id");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error delete provider by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateProvider(int providerId, ProviderEntity providerEntity) {
        Response response = new Response();
        try {
            Optional<ProviderEntity> optionalProviderEntity = this.providerRepository.findById(providerId);
            if (optionalProviderEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Provider id " + providerId + " not found");
            } else {
                ProviderEntity existProvider = optionalProviderEntity.get();
                existProvider.setName(providerEntity.getName());
                existProvider.setImage(providerEntity.getImage());
                existProvider.setNumberPhone(providerEntity.getNumberPhone());
                existProvider.setAddress(providerEntity.getAddress());
                ProviderEntity updatedProvider = this.providerRepository.save(existProvider);
                ProviderDTO providerDTO = EntityToDTOMapper.mapProviderEntityToProviderDTO(updatedProvider);
                response.setStatusCode(200);
                response.setMessage("Success update provider");
                response.setProvider(providerDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error update provider: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findProviderByByNameContaining(String name) {
        Response response = new Response();
        try {
            List<ProviderEntity> providerEntityList = this.providerRepository.findByNameContaining(name);
            if (providerEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No provider found");
            } else {
                List<ProviderDTO> providerDTOList = EntityToDTOMapper.mapProviderEntityListToProviderDTOList(providerEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find provider by name containing");
                response.setProviderList(providerDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error find provider by name containing: " + e.getMessage());
        }
        return response;
    }

    private boolean isProviderExistByName(String name) {
        return this.providerRepository.findByName(name).isPresent();
    }
}
