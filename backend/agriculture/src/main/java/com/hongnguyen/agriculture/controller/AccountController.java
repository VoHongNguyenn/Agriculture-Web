package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.AccountEntity;
import com.hongnguyen.agriculture.repository.AccountRepository;
import com.hongnguyen.agriculture.request.ChangePasswordRequest;
import com.hongnguyen.agriculture.request.CreateAccountRequest;
import com.hongnguyen.agriculture.service.AccountService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {
    private final AccountService accountService;

    @Autowired
    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @GetMapping("")
    public ResponseEntity<Response> getAllAccount() {
        Response response = this.accountService.getAllAccount();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Response> getAccountById(@PathVariable Long id) {
        Response response = this.accountService.getAccountById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getAccountPlusCart/{id}")
    public ResponseEntity<Response> getAccountByIdPlusCart(@PathVariable Long id) {
        Response response = this.accountService.getAccountByIdPlusCart(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getLoggedInAccountNotPassword")
    public ResponseEntity<Response> getLoggedInAccountNotPassword() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        Response response = this.accountService.getLoggedInAccountNotPassword(email);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

//    @PostMapping("/addAccount")
//    public ResponseEntity<Response> addAccount(@RequestBody AccountEntity accountEntity) {
//        Response response = this.accountService.addAccount(accountEntity);
//        return ResponseEntity.status(response.getStatusCode()).body(response);
//    }

    @PostMapping("/addAccount")
    public ResponseEntity<Response> addAccount(@RequestBody CreateAccountRequest createAccountRequest) {
        Response response = this.accountService.addAccount(createAccountRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<Response> deleteAccountById(@PathVariable Long id) {
        Response response = this.accountService.deleteAccountById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/updateById/{id}")
    public ResponseEntity<Response> updateAccountById(@PathVariable Long id, @RequestBody AccountEntity newAccount) {
        Response response = this.accountService.updateAccount(id, newAccount);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByNameContaining")
    public ResponseEntity<Response> findAccountByNameContaining(@RequestParam("name") String name) {
        Response response = this.accountService.findAccountByNameContaining(name);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByRole")
    public ResponseEntity<Response> findAccountByRole(@RequestParam("role") String role) {
        Response response = this.accountService.findAccountByRole(role);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/changePassword/{id}")
    public ResponseEntity<Response> changePassword(@PathVariable Long id,
                                                   @RequestBody ChangePasswordRequest changePasswordRequest) {
        Response response = this.accountService.changePasswordLoggedInAccount(id, changePasswordRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/countCustomerAccount")
    public ResponseEntity<Long> countCustomerAccount() {
        long result = this.accountService.countCustomerAccount();
        return ResponseEntity.ok(result);
    }
}
