package com.hongnguyen.agriculture.repository;

import com.hongnguyen.agriculture.entity.AccountEntity;
import com.hongnguyen.agriculture.enums.AccountRole;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AccountRepository extends JpaRepository<AccountEntity, Long> {
    Optional<AccountEntity> findByEmail(String email);
    Optional<AccountEntity> findByUserName(String userName);
    List<AccountEntity> findByNameContaining(String name);
    List<AccountEntity> findByRole(AccountRole accountRole);
    List<AccountEntity> findByStatusAccountTrue();
    long countByRole(AccountRole role);
}
