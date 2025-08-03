package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.AccountEntity;
import com.hongnguyen.agriculture.request.ChangePasswordRequest;
import com.hongnguyen.agriculture.request.CreateAccountRequest;
import com.hongnguyen.agriculture.request.LoginRequest;

public interface AccountService {

    Response login(LoginRequest loginRequest);

    Response getLoggedInAccountNotPassword(String email);

    Response getAllAccount();

    Response getAccountById(Long accountId);

    Response getAccountByIdPlusCart(Long accountId);

    //    Response addAccount(AccountEntity accountEntity);
    Response addAccount(CreateAccountRequest createAccountRequest);

    Response deleteAccountById(long accountId);

    Response updateAccount(long accountId, AccountEntity newAccount);

    Response findAccountByNameContaining(String name);

    Response findAccountByRole(String role);

    Response changePasswordLoggedInAccount(Long accountId, ChangePasswordRequest changePasswordRequest);

    long countCustomerAccount();
}
