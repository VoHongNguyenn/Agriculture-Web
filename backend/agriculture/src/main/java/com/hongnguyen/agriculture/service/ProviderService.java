package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.ProviderEntity;

public interface ProviderService {
    Response getAllProvider();

    Response getProviderById(int providerId);

    Response addProvider(ProviderEntity providerEntity);

    Response deleteProviderById(int providerId);

    Response updateProvider(int providerId, ProviderEntity providerEntity);

    Response findProviderByByNameContaining(String name);
}
