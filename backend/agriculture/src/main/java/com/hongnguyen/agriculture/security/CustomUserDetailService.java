package com.hongnguyen.agriculture.security;

import com.hongnguyen.agriculture.entity.AccountEntity;
import com.hongnguyen.agriculture.exception.NotFoundException;
import com.hongnguyen.agriculture.repository.AccountRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailService implements UserDetailsService {

    private final AccountRepository accountRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        AccountEntity accountEntity = this.accountRepository.findByEmail(username)
                .orElseThrow(() -> new NotFoundException("Account Email not found"));
        AuthUser authUser = new AuthUser(accountEntity);
        return authUser;
    }
}
