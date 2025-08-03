package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.ProviderEntity;
import com.hongnguyen.agriculture.repository.ProviderRepository;
import com.hongnguyen.agriculture.service.ProviderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/providers")
public class ProviderController {

    private final ProviderService providerService;

    @Autowired
    public ProviderController(ProviderService providerService) {
        this.providerService = providerService;
    }

    @GetMapping("")
    public ResponseEntity<Response> getAllProvider() {
        Response response = this.providerService.getAllProvider();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Response> getProviderById(@PathVariable Integer id) {
        Response response = this.providerService.getProviderById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PostMapping("/addProvider")
    public ResponseEntity<Response> addProvider(@RequestBody ProviderEntity providerEntity) {
        Response response = this.providerService.addProvider(providerEntity);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @DeleteMapping("/deleteById/{id}")
    public ResponseEntity<Response> deleteProviderById(@PathVariable Integer id) {
        Response response = this.providerService.deleteProviderById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/updateProvider/{id}")
    public ResponseEntity<Response> updateProvider(@PathVariable Integer id, @RequestBody ProviderEntity providerEntity) {
        Response response = this.providerService.updateProvider(id, providerEntity);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByNameContaining")
    public ResponseEntity<Response> findByNameContaining(@RequestParam("name") String name) {
        Response response = this.providerService.findProviderByByNameContaining(name);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
