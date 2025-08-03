package com.hongnguyen.agriculture.controller;

import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.request.CreateOrderBillRequest;
import com.hongnguyen.agriculture.request.UpdateStatusOrderBillRequest;
import com.hongnguyen.agriculture.service.OrderBillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/orderBills")
public class OrderBillController {
    private final OrderBillService orderBillService;

    @Autowired
    public OrderBillController(OrderBillService orderBillService) {
        this.orderBillService = orderBillService;
    }

    @GetMapping("")
    public ResponseEntity<Response> getAllOrderBill() {
        Response response = this.orderBillService.getAllOrderBill();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Response> getOrderBillById(@PathVariable Long id) {
        Response response = this.orderBillService.getOrderBillById(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getOrderBillByIdPlusOrderBillItems/{id}")
    public ResponseEntity<Response> getOrderBillByIdPlusOrderBillItems(@PathVariable Long id) {
        Response response = this.orderBillService.getOrderBillByIdPlusOrderBillItems(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PostMapping("/addOrderBill")
    public ResponseEntity<Response> createOrderBill(@RequestBody CreateOrderBillRequest createOrderBillRequest) {
        Response response = this.orderBillService.createOrderBill(createOrderBillRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/updateStatus")
    public ResponseEntity<Response> updateStatusOrderBill(@RequestBody UpdateStatusOrderBillRequest updateStatusOrderBillRequest) {
        Response response = this.orderBillService.updateStatusOrderBill(updateStatusOrderBillRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/findByDateRange")
    public ResponseEntity<Response> findOrderBillByDateRange(
            @RequestParam("startDay") @DateTimeFormat(pattern = "dd/MM/yyyy HH:mm") LocalDateTime startDay,
            @RequestParam("endDay") @DateTimeFormat(pattern = "dd/MM/yyyy HH:mm") LocalDateTime endDay) {
        Response response = this.orderBillService.findOrderBillByDateRange(startDay, endDay);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getOrderBillToday")
    public ResponseEntity<Response> getOrderBillToday() {
        Response response = this.orderBillService.getOrderBillToday();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getTotalRevenueOfWeek")
    public ResponseEntity<Long> getTotalRevenueOfWeek() {
        Long result = this.orderBillService.calculateTotalRevenueOfWeek();
        return ResponseEntity.ok(result);
    }

    @GetMapping("/getOrderBillByCustomerId/{id}")
    public ResponseEntity<Response> getOrderBillByCustomerId(@PathVariable long id) {
        Response response = this.orderBillService.getOrderBillsByCustomerId(id);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @GetMapping("/getOrderBillOfCurrentWeek")
    public ResponseEntity<Response> getOrderBillOfCurrentWeek() {
        Response response = this.orderBillService.getOrderBillsOfCurrentWeek();
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }

    @PutMapping("/updateOrderBillStatus")
    public ResponseEntity<Response> updateOrderBillStatus(@RequestBody UpdateStatusOrderBillRequest updateStatusOrderBillRequest) {
        Response response = this.orderBillService.updateStatusOrderBill(updateStatusOrderBillRequest);
        return ResponseEntity.status(response.getStatusCode()).body(response);
    }
}
