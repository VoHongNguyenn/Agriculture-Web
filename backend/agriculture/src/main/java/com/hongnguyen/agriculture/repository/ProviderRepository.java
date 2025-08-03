package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.ProviderEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProviderRepository extends JpaRepository<ProviderEntity, Integer> {

    Optional<ProviderEntity> findByName(String name);

    List<ProviderEntity> findByNameContaining(String name);

    List<ProviderEntity> findByStatusTrue();
}
