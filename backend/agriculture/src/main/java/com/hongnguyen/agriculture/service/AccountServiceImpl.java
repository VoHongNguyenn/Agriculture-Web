package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.AccountDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.AccountEntity;
import com.hongnguyen.agriculture.entity.AddressEntity;
import com.hongnguyen.agriculture.entity.CartEntity;
import com.hongnguyen.agriculture.enums.AccountRole;
import com.hongnguyen.agriculture.exception.NotFoundException;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.AccountRepository;
import com.hongnguyen.agriculture.repository.CartRepository;
import com.hongnguyen.agriculture.request.ChangePasswordRequest;
import com.hongnguyen.agriculture.request.CreateAccountRequest;
import com.hongnguyen.agriculture.request.LoginRequest;
import com.hongnguyen.agriculture.security.JWTUtils;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import javax.swing.text.html.Option;
import java.util.List;
import java.util.Optional;

@Service
public class AccountServiceImpl implements AccountService {

    private final AccountRepository accountRepository;
    private final CartRepository cartRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JWTUtils jwtUtils;


    public AccountServiceImpl(AccountRepository accountRepository, CartRepository cartRepository,
                              PasswordEncoder passwordEncoder,
                              AuthenticationManager authenticationManager, JWTUtils jwtUtils) {
        this.accountRepository = accountRepository;
        this.cartRepository = cartRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
    }

    @Override
    public Response login(LoginRequest loginRequest) {
        Response response = new Response();
        try {
            this.authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getEmail(),
                    loginRequest.getPassword()));
            AccountEntity account = this.accountRepository.findByEmail(loginRequest.getEmail())
                    .orElseThrow(() -> new NotFoundException("Email not found"));
            var token = this.jwtUtils.generateToken(account);
            response.setStatusCode(200);
            response.setToken(token);
            response.setRole(String.valueOf(account.getRole()));
            response.setExpirationTime("7 Days");
            response.setMessage("Login success");

        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error login account: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getLoggedInAccountNotPassword(String email) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findByEmail(email);
            if (optionalAccountEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account email " + email + " not found");
            } else {
                AccountEntity existAccount = optionalAccountEntity.get();
                AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTO(existAccount);
                response.setStatusCode(200);
                response.setMessage("Success get loggedIn account not password");
                response.setAccount(accountDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get loggedIn account: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAllAccount() {
        Response response = new Response();
        try {
            List<AccountEntity> accountEntityList = this.accountRepository.findByStatusAccountTrue();
            if (accountEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No account found");
            } else {
                List<AccountDTO> accountDTOList = EntityToDTOMapper.mapAccountEntityListToAccountDTOList(accountEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get all accounts");
                response.setAccountList(accountDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get all account: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAccountById(Long accountId) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findById(accountId);
            if (optionalAccountEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account id " + accountId + " not found");
            } else {
                AccountEntity existAccount = optionalAccountEntity.get();
                AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTO(existAccount);
                response.setStatusCode(200);
                response.setMessage("Success get account by id");
                response.setAccount(accountDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get account by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getAccountByIdPlusCart(Long accountId) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findById(accountId);
            if (optionalAccountEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account id " + accountId + " not found");
            } else {
                AccountEntity existAccount = optionalAccountEntity.get();
                AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTOPlusCartDTO(existAccount);
                response.setStatusCode(200);
                response.setMessage("Success get account by id");
                response.setAccount(accountDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get account by id plus cart: " + e.getMessage());
        }
        return response;
    }

//    @Override
//    public Response addAccount(AccountEntity accountEntity) {
//        Response response = new Response();
//        try {
//            if (this.isAccountExistByEmail(accountEntity.getEmail())) {
//                response.setStatusCode(400);
//                response.setMessage("Account email already exist");
//            } else if (this.isAccountExistByUsername(accountEntity.getUserNameForDisplay())) {
//                response.setStatusCode(400);
//                response.setMessage("Account username already exist");
//            } else {
//                accountEntity.setPassword(this.passwordEncoder.encode(accountEntity.getPassword()));
//                AccountEntity savedAccount = this.accountRepository.save(accountEntity);
//                AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTO(savedAccount);
//                response.setStatusCode(200);
//                response.setMessage("Success add account");
//                response.setAccount(accountDTO);
//            }
//        } catch (Exception e) {
//            response.setStatusCode(500);
//            response.setMessage("Error add account: " + e.getMessage());
//        }
//        return response;
//    }

    @Override
    public Response addAccount(CreateAccountRequest createAccountRequest) {
        Response response = new Response();
        try {
            if (this.isAccountExistByEmail(createAccountRequest.getAccountEntity().getEmail())) {
                response.setStatusCode(400);
                response.setMessage("Account email already exist");
            } else if (this.isAccountExistByUsername(createAccountRequest.getAccountEntity().getUserNameForDisplay())) {
                response.setStatusCode(400);
                response.setMessage("Account username already exist");
            } else {
                AccountEntity accountEntity = createAccountRequest.getAccountEntity();
                AddressEntity addressEntity = createAccountRequest.getAddressEntity();
                accountEntity.setPassword(this.passwordEncoder.encode(accountEntity.getPassword()));
                accountEntity.setStatusAccount(true);
                accountEntity.setAddress(addressEntity);
                addressEntity.setAccountEntity(accountEntity);
                AccountEntity savedAccount = this.accountRepository.save(accountEntity);
                // kiểm tra nếu đây là tài khoản khách hàng thì tạo luôn cart
                if (accountEntity.getRole().equals(AccountRole.CUSTOMER)) {
                    CartEntity cartEntity = new CartEntity(0, null, savedAccount);
                    savedAccount.setCart(cartEntity);
                    this.cartRepository.save(cartEntity);
                }
                AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTO(savedAccount);
                response.setStatusCode(200);
                response.setMessage("Success add account");
                response.setAccount(accountDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error add account: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response deleteAccountById(long accountId) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findById(accountId);
            if (optionalAccountEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account id " + accountId + " not found");
            } else {
//                this.accountRepository.deleteById(accountId);
                AccountEntity existAccount = optionalAccountEntity.get();
                existAccount.setStatusAccount(false);
                AccountEntity savedAccount = this.accountRepository.save(existAccount);
                response.setStatusCode(200);
                response.setMessage("Success delete account by id");
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error delete account by id: " + e.getMessage());
        }
        return response;
    }

//    @Override
//    public Response updateAccount(long accountId, AccountEntity newAccount) {
//        Response response = new Response();
//        try {
//            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findById(accountId);
//            if (optionalAccountEntity.isEmpty()) {
//                response.setStatusCode(400);
//                response.setMessage("Account id " + accountId + " not found");
//            } else {
//                AccountEntity existAccount = optionalAccountEntity.get();
//                existAccount.setName(newAccount.getName());
//                existAccount.setAvatar(newAccount.getAvatar());
//                existAccount.setPhoneNumber(newAccount.getPhoneNumber());
//                existAccount.setUserName(newAccount.getUserNameForDisplay());
//                existAccount.setRole(newAccount.getRole());
//                existAccount.setEmail(newAccount.getEmail());
//                AccountEntity updatedAccount = this.accountRepository.save(existAccount);
//                AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTO(updatedAccount);
//                response.setStatusCode(200);
//                response.setMessage("Success update account by id");
//                response.setAccount(accountDTO);
//            }
//        } catch (Exception e) {
//            response.setStatusCode(500);
//            response.setMessage("Error update account by id: " + e.getMessage());
//        }
//        return response;
//    }

    @Override
    public Response updateAccount(long accountId, AccountEntity newAccount) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findById(accountId);
            if (optionalAccountEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account id " + accountId + " not found");
            } else {
                AccountEntity existAccount = optionalAccountEntity.get();
                existAccount.setName(newAccount.getName());
                existAccount.setAvatar(newAccount.getAvatar());
                existAccount.setPhoneNumber(newAccount.getPhoneNumber());
                existAccount.setUserName(newAccount.getUserNameForDisplay());
                existAccount.setRole(newAccount.getRole());
                existAccount.setEmail(newAccount.getEmail());

                // Cập nhật địa chỉ (chỉ update từng field, không gán object mới)
                AddressEntity oldAddress = existAccount.getAddress();
                AddressEntity newAddress = newAccount.getAddress();
                if (oldAddress != null && newAddress != null) {
                    oldAddress.setAddressDetail(newAddress.getAddressDetail());
                    oldAddress.setVillage(newAddress.getVillage());
                    oldAddress.setDistrict(newAddress.getDistrict());
                    oldAddress.setProvince(newAddress.getProvince());
                }
                // Nếu AddressEntity hiện tại là null và newAccount có Address => tạo mới
                if (oldAddress == null && newAddress != null) {
                    existAccount.setAddress(newAddress);
                }

                AccountEntity updatedAccount = this.accountRepository.save(existAccount);
                AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTO(updatedAccount);
                response.setStatusCode(200);
                response.setMessage("Success update account by id");
                response.setAccount(accountDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error update account by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findAccountByNameContaining(String name) {
        Response response = new Response();
        try {
            List<AccountEntity> accountEntityList = this.accountRepository.findByNameContaining(name);
            if (accountEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No account found");
            } else {
                List<AccountDTO> accountDTOList = EntityToDTOMapper.mapAccountEntityListToAccountDTOList(accountEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find account by name containing");
                response.setAccountList(accountDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error find account by name containing: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findAccountByRole(String role) {
        Response response = new Response();
        try {
            AccountRole accountRole = AccountRole.valueOf(role);
            List<AccountEntity> accountEntityList = this.accountRepository.findByRole(accountRole);
            if (accountEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No account found");
            } else {
                List<AccountDTO> accountDTOList = EntityToDTOMapper.mapAccountEntityListToAccountDTOList(accountEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find account by role");
                response.setAccountList(accountDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error find account by role: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response changePasswordLoggedInAccount(Long accountId, ChangePasswordRequest changePasswordRequest) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findById(accountId);
            if (optionalAccountEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account id " + accountId + " not found");
            } else {
                AccountEntity existAccount = optionalAccountEntity.get();
                if (this.passwordEncoder.matches(changePasswordRequest.getCurrentPassword(), existAccount.getPassword())) {
                    existAccount.setPassword(this.passwordEncoder.encode(changePasswordRequest.getNewPassword()));
                    AccountEntity updatedAccount = this.accountRepository.save(existAccount);
                    AccountDTO accountDTO = EntityToDTOMapper.mapAccountEntityToAccountDTO(updatedAccount);
                    response.setStatusCode(200);
                    response.setMessage("Success change password");
                    response.setAccount(accountDTO);
                } else {
                    response.setStatusCode(401);
                    response.setMessage("Password incorrect");
                }
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error change password: " + e.getMessage());
        }
        return response;
    }

    @Override
    public long countCustomerAccount() {
        AccountRole role = AccountRole.CUSTOMER;
        return this.accountRepository.countByRole(role);
    }

    private boolean isAccountExistByEmail(String email) {
        return this.accountRepository.findByEmail(email).isPresent();
    }

    private boolean isAccountExistByUsername(String username) {
        return this.accountRepository.findByUserName(username).isPresent();
    }
}
