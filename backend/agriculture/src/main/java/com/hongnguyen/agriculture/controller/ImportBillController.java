package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.request.CreateImportBillRequest;
import com.hongnguyen.agriculture.service.ImportBillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/importBills")
public class ImportBillController {

    private final ImportBillService importBillService;

    @Autowired
    public ImportBillController(ImportBillService importBillService) {
        this.importBillService = importBillService;
    }

    @GetMapping("")
    public ResponseEntity<Response> getAllImportBill() {
        Response response = this.importBillService.getAllImportBill();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Response> getImportBillById(@PathVariable Long id) {
        Response response = this.importBillService.getImportBillById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getByIdPlusImportBillItems/{id}")
    public ResponseEntity<Response> getImportBillByIdPlusImportBillItemList(@PathVariable Long id) {
        Response response = this.importBillService.getImportBillByIdPlusImportBillItemList(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PostMapping("/createImportBill")
    public ResponseEntity<Response> createImportBill(@RequestBody CreateImportBillRequest createImportBillRequest) {
        Response response = this.importBillService.createImportBill(createImportBillRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByAccountInChargeId/{id}")
    public ResponseEntity<Response> findByAccountInChargeId(@PathVariable Long id) {
        Response response = this.importBillService.getImportBillByAccountInCharge(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByProviderId/{id}")
    public ResponseEntity<Response> findByProviderId(@PathVariable Integer id) {
        Response response = this.importBillService.getImportBillByProviderId(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByProviderNameContaining")
    public ResponseEntity<Response> findByProviderNameContaining(@RequestParam String name) {
        Response response = this.importBillService.findImportBillByProviderName(name);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByDateRange")
    public ResponseEntity<Response> findByDateRange(
            @RequestParam("startDay") @DateTimeFormat(pattern = "dd/MM/yyyy HH:mm") LocalDateTime startDay,
            @RequestParam("endDay") @DateTimeFormat(pattern = "dd/MM/yyyy HH:mm") LocalDateTime endDay) {
        Response response = this.importBillService.findImportBillByRange(startDay, endDay);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getTotalImportPriceOfWeek")
    public ResponseEntity<Long> getTotalImportPriceOfWeek() {
        long result = this.importBillService.calculateTotalImportPriceOfWeek();
        return ResponseEntity.ok(result);
    }

}
