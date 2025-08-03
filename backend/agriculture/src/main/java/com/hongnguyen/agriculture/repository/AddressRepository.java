package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.AddressEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AddressRepository extends JpaRepository<AddressEntity, Long> {
}
