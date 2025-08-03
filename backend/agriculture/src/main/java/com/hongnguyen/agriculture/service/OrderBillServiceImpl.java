package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.OrderBillDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.AccountEntity;
import com.hongnguyen.agriculture.entity.OrderBillEntity;
import com.hongnguyen.agriculture.entity.OrderBillItemEntity;
import com.hongnguyen.agriculture.entity.ProductEntity;
import com.hongnguyen.agriculture.enums.OrderStatus;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.AccountRepository;
import com.hongnguyen.agriculture.repository.OrderBillItemRepository;
import com.hongnguyen.agriculture.repository.OrderBillRepository;
import com.hongnguyen.agriculture.repository.ProductRepository;
import com.hongnguyen.agriculture.request.CreateOrderBillItemRequest;
import com.hongnguyen.agriculture.request.CreateOrderBillRequest;
import com.hongnguyen.agriculture.request.UpdateStatusOrderBillRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.temporal.TemporalAdjusters;
import java.util.List;
import java.util.Optional;

@Service
public class OrderBillServiceImpl implements OrderBillService {

    private final OrderBillRepository orderBillRepository;
    private final AccountRepository accountRepository;
    private final OrderBillItemRepository orderBillItemRepository;
    private final ProductRepository productRepository;

    @Autowired
    public OrderBillServiceImpl(OrderBillRepository orderBillRepository,
                                AccountRepository accountRepository,
                                OrderBillItemRepository orderBillItemRepository,
                                ProductRepository productRepository) {
        this.orderBillRepository = orderBillRepository;
        this.accountRepository = accountRepository;
        this.orderBillItemRepository = orderBillItemRepository;
        this.productRepository = productRepository;
    }

    @Override
    public Response getAllOrderBill() {
        Response response = new Response();
        try {
            List<OrderBillEntity> orderBillEntityList = this.orderBillRepository.findAll();
            if (orderBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No orderBill found");
            } else {
                List<OrderBillDTO> orderBillDTOList = EntityToDTOMapper.mapOrderBillEntityListToOrderBillDTOList(orderBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get all orderBill");
                response.setOrderBillList(orderBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get all orderBill: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getOrderBillById(long orderBillId) {
        Response response = new Response();
        try {
            Optional<OrderBillEntity> optionalOrderBillEntity = this.orderBillRepository.findById(orderBillId);
            if (optionalOrderBillEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("OrderBill id " + orderBillId + " not found");
            } else {
                OrderBillEntity existOrderBill = optionalOrderBillEntity.get();
                OrderBillDTO orderBillDTO = EntityToDTOMapper.mapOrderBillEntityToOrderBillDTO(existOrderBill);
                response.setStatusCode(200);
                response.setMessage("Success get orderBill by id");
                response.setOrderBill(orderBillDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get orderBill by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getOrderBillByIdPlusOrderBillItems(long orderBillId) {
        Response response = new Response();
        try {
            Optional<OrderBillEntity> optionalOrderBillEntity = this.orderBillRepository.findById(orderBillId);
            if (optionalOrderBillEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("OrderBill id " + orderBillId + " not found");
            } else {
                OrderBillEntity existOrderBill = optionalOrderBillEntity.get();
                OrderBillDTO orderBillDTO = EntityToDTOMapper.
                        mapOrderBillEntityToOrderBillDTOPlusOrderBillItemDTOList(existOrderBill);
                response.setStatusCode(200);
                response.setMessage("Success get orderBill + orderBillItems by orderBillId");
                response.setOrderBill(orderBillDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get orderBill + orderBillItems by id: " + e.getMessage());
        }
        return response;
    }

//    @Override
//    public Response createOrderBill(CreateOrderBillRequest createOrderBillRequest) {
//        Response response = new Response();
//        try {
//            // kiểm tra tài khoản khách hàng có tồn tại
//            Optional<AccountEntity> optionalAccountCustomer = this.accountRepository.findById(createOrderBillRequest.getCustomerId());
//            // Optional<AccountEntity> optionalAccountStaff = this.accountRepository.findById(createOrderBillRequest.getStaffId());
//            if (optionalAccountCustomer.isEmpty()) {
//                response.setStatusCode(400);
//                response.setMessage("Customer id " + createOrderBillRequest.getCustomerId() + " not found");
//            } else {
//                // lấy OrderBill từ createOrderBillRequest ra cho dễ làm
//                OrderBillEntity orderBillEntity = createOrderBillRequest.getOrderBillEntity();
//                AccountEntity customerAccount = optionalAccountCustomer.get();
//                orderBillEntity.setCustomer(customerAccount);
//                orderBillEntity.setStaff(null);
//                orderBillEntity.setOrderBillItemEntityList(null);
//
//                // tính toán tổng giá trị hoá đơn
//                long totalOrderBillPrice = 0;
//
//                // lưu OrderBill trước để có ID
//                OrderBillEntity savedOrderBill = this.orderBillRepository.save(orderBillEntity);
//
//                // lưu OrderBillItem
//                for (CreateOrderBillItemRequest itemRequest : createOrderBillRequest.getCreateOrderBillItemRequestList()) {
//                    // kiểm tra sản phẩm có tồn tại hay không
//                    Optional<ProductEntity> optionalProductEntity = this.productRepository.findById(itemRequest.getProductId());
//                    if (optionalProductEntity.isEmpty()) {
//                        response.setStatusCode(400);
//                        response.setMessage("Product id " + itemRequest.getProductId() + " not found");
//                    } else {
//                        // tiến hành lưu OrderBillItem
//                        OrderBillItemEntity orderBillItemEntity = new OrderBillItemEntity();
//                        orderBillItemEntity.setQuantity(itemRequest.getQuantity());
//                        orderBillItemEntity.setSalePriceOfProduct(itemRequest.getSalePriceOfProduct());
//                        orderBillItemEntity.setProduct(optionalProductEntity.get());
//                        orderBillItemEntity.setOrderBill(savedOrderBill);
//                        totalOrderBillPrice += itemRequest.getQuantity() * itemRequest.getSalePriceOfProduct();
//                        this.orderBillItemRepository.save(orderBillItemEntity);
//                    }
//                }
//
//                savedOrderBill.setTotalPrice(totalOrderBillPrice);
//                OrderBillEntity savedOrderBill2 = this.orderBillRepository.save(savedOrderBill);
//                OrderBillDTO orderBillDTO = EntityToDTOMapper.mapOrderBillEntityToOrderBillDTO(savedOrderBill2);
//                response.setStatusCode(200);
//                response.setMessage("Success create orderBill");
//                response.setOrderBill(orderBillDTO);
//
//            }
//        } catch (Exception e) {
//            response.setStatusCode(500);
//            response.setMessage("Error create orderBill: " + e.getMessage());
//        }
//        return response;
//    }

    @Override
    public Response createOrderBill(CreateOrderBillRequest createOrderBillRequest) {
        Response response = new Response();
        try {
            // kiểm tra tài khoản khách hàng có tồn tại
            Optional<AccountEntity> optionalAccountCustomer = this.accountRepository.findById(createOrderBillRequest.getCustomerId());
            Optional<AccountEntity> optionalAccountStaff = this.accountRepository.findById(createOrderBillRequest.getStaffId());
            if (optionalAccountCustomer.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Customer id " + createOrderBillRequest.getCustomerId() + " not found");
            } else if (optionalAccountStaff.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Staff id " + createOrderBillRequest.getStaffId() + " not found");
            } else {
                // lấy OrderBill từ createOrderBillRequest ra cho dễ làm
                OrderBillEntity orderBillEntity = createOrderBillRequest.getOrderBillEntity();
                AccountEntity customerAccount = optionalAccountCustomer.get();
                AccountEntity staffAccount = optionalAccountStaff.get();
                orderBillEntity.setCustomer(customerAccount);
                orderBillEntity.setStaff(staffAccount);
                orderBillEntity.setOrderBillItemEntityList(null);

                // tính toán tổng giá trị hoá đơn
                long totalOrderBillPrice = 0;

                // lưu OrderBill trước để có ID
                OrderBillEntity savedOrderBill = this.orderBillRepository.save(orderBillEntity);

                // lưu OrderBillItem
                for (CreateOrderBillItemRequest itemRequest : createOrderBillRequest.getCreateOrderBillItemRequestList()) {
                    // kiểm tra sản phẩm có tồn tại hay không
                    Optional<ProductEntity> optionalProductEntity = this.productRepository.findById(itemRequest.getProductId());
                    if (optionalProductEntity.isEmpty()) {
                        response.setStatusCode(400);
                        response.setMessage("Product id " + itemRequest.getProductId() + " not found");
                    } else {
                        // tiến hành lưu OrderBillItem
                        OrderBillItemEntity orderBillItemEntity = new OrderBillItemEntity();
                        orderBillItemEntity.setQuantity(itemRequest.getQuantity());
                        orderBillItemEntity.setSalePriceOfProduct(itemRequest.getSalePriceOfProduct());
                        orderBillItemEntity.setProduct(optionalProductEntity.get());
                        orderBillItemEntity.setOrderBill(savedOrderBill);
                        totalOrderBillPrice += itemRequest.getQuantity() * itemRequest.getSalePriceOfProduct();
                        this.orderBillItemRepository.save(orderBillItemEntity);
                    }
                }

                savedOrderBill.setTotalPrice(totalOrderBillPrice);
                OrderBillEntity savedOrderBill2 = this.orderBillRepository.save(savedOrderBill);
                OrderBillDTO orderBillDTO = EntityToDTOMapper.mapOrderBillEntityToOrderBillDTO(savedOrderBill2);
                response.setStatusCode(200);
                response.setMessage("Success create orderBill");
                response.setOrderBill(orderBillDTO);

            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error create orderBill: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response updateStatusOrderBill(UpdateStatusOrderBillRequest updateStatusOrderBillRequest) {
        Response response = new Response();
        try {
            Optional<OrderBillEntity> optionalOrderBillEntity = this.orderBillRepository.findById(updateStatusOrderBillRequest.getOrderBillId());
            Optional<AccountEntity> optionalStaff = this.accountRepository.findById(updateStatusOrderBillRequest.getStaffId());
            if (optionalOrderBillEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("OrderBill id " + updateStatusOrderBillRequest.getOrderBillId() + " not found");
            } else if (optionalStaff.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Staff id " + updateStatusOrderBillRequest.getStaffId() + " not found");
            } else {
                OrderBillEntity existOrderBill = optionalOrderBillEntity.get();
                AccountEntity existStaff = optionalStaff.get();
                existOrderBill.setStatus(OrderStatus.valueOf(updateStatusOrderBillRequest.getStatus()));
                existOrderBill.setStaff(existStaff);
                OrderBillEntity updatedOrderBill = this.orderBillRepository.save(existOrderBill);
                OrderBillDTO orderBillDTO = EntityToDTOMapper.mapOrderBillEntityToOrderBillDTO(updatedOrderBill);
                response.setStatusCode(200);
                response.setMessage("Success update status orderBill");
                response.setOrderBill(orderBillDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error update orderBill status: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findOrderBillByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        Response response = new Response();
        try {
            List<OrderBillEntity> orderBillEntityList = this.orderBillRepository.findByCreateAtBetween(startDate, endDate);
            if (orderBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No orderBill found");
            } else {
                List<OrderBillDTO> orderBillDTOList = EntityToDTOMapper.mapOrderBillEntityListToOrderBillDTOList(orderBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find orderBill by startDay and endDay");
                response.setOrderBillList(orderBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error find orderBill by date range: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getOrderBillToday() {
        Response response = new Response();
        try {
            LocalDate today = LocalDate.now();
            LocalDateTime startOfDay = today.atStartOfDay(); // 00:00:00
            LocalDateTime endOfDay = today.atTime(LocalTime.MAX); // 23:59:59.999999999
            List<OrderBillEntity> orderBillEntityList = this.orderBillRepository.getOrderBillToday(startOfDay, endOfDay);
            if (orderBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No orderBill in today");
            } else {
                List<OrderBillDTO> orderBillDTOList = EntityToDTOMapper.mapOrderBillEntityListToOrderBillDTOList(orderBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get orderBill today");
                response.setOrderBillList(orderBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get orderBill today: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Long calculateTotalRevenueOfWeek() {
        // Lấy thời điểm hiện tại
        LocalDateTime now = LocalDateTime.now();

        // Xác định ngày đầu tuần (thứ 2)
        LocalDate today = now.toLocalDate();
        DayOfWeek currentDay = today.getDayOfWeek();

        // Tính offset để lùi về thứ 2
        int daysFromMonday = currentDay.getValue() - DayOfWeek.MONDAY.getValue(); // MONDAY = 1
        LocalDate monday = today.minusDays(daysFromMonday);

        // Ngày cuối tuần là chủ nhật
        LocalDate sunday = monday.plusDays(6);

        // Chuyển sang LocalDateTime để so sánh
        LocalDateTime startOfWeek = monday.atStartOfDay();
        LocalDateTime endOfWeek = sunday.atTime(LocalTime.MAX);

        return this.orderBillRepository.calculateTotalOrderBillPriceOfWeek(startOfWeek, endOfWeek);
    }

    @Override
    public Response getOrderBillsByCustomerId(long customerId) {
        Response response = new Response();
        try {
            List<OrderBillEntity> orderBillEntityList = this.orderBillRepository.findByCustomerId(customerId);
            if (orderBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No orderBill found with customerId " + customerId);
            } else {
                List<OrderBillDTO> orderBillDTOList = EntityToDTOMapper.mapOrderBillEntityListToOrderBillDTOList(orderBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get orderBills by customerId");
                response.setOrderBillList(orderBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get orderBill by accountId: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getOrderBillsOfCurrentWeek() {
        Response response = new Response();
        try {
            LocalDate today = LocalDate.now();

            // Tính ngày đầu tuần (Thứ 2)
            LocalDate startOfWeek = today.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));

            // Tính ngày cuối tuần (Chủ nhật)
            LocalDate endOfWeek = today.with(TemporalAdjusters.nextOrSame(DayOfWeek.SUNDAY));

            // Chuyển sang LocalDateTime
            LocalDateTime startDateTime = startOfWeek.atStartOfDay();
            LocalDateTime endDateTime = endOfWeek.atTime(LocalTime.MAX);

            List<OrderBillEntity> orderBillEntityList = this.orderBillRepository.findByCreateAtBetween(startDateTime, endDateTime);
            if (orderBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No orderBill of current week");
            } else {
                List<OrderBillDTO> orderBillDTOList = EntityToDTOMapper.mapOrderBillEntityListToOrderBillDTOList(orderBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get orderBill of current week");
                response.setOrderBillList(orderBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get orderBill of current week: " + e.getMessage());
        }
        return response;
    }
}
