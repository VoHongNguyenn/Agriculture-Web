package com.hongnguyen.agriculture.service;

import com.hongnguyen.agriculture.dto.ImportBillDTO;
import com.hongnguyen.agriculture.dto.Response;
import com.hongnguyen.agriculture.entity.*;
import com.hongnguyen.agriculture.mapper.EntityToDTOMapper;
import com.hongnguyen.agriculture.repository.*;
import com.hongnguyen.agriculture.request.CreateImportBillItemRequest;
import com.hongnguyen.agriculture.request.CreateImportBillRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

@Service
public class ImportBillServiceImpl implements ImportBillService {

    private final ImportBillRepository importBillRepository;
    private final AccountRepository accountRepository;
    private final ProviderRepository providerRepository;
    private final ProductRepository productRepository;
    private final ImportBillItemRepository importBillItemRepository;

    @Autowired
    public ImportBillServiceImpl(ImportBillRepository importBillRepository, AccountRepository accountRepository,
                                 ProviderRepository providerRepository, ProductRepository productRepository,
                                 ImportBillItemRepository importBillItemRepository) {
        this.importBillRepository = importBillRepository;
        this.accountRepository = accountRepository;
        this.providerRepository = providerRepository;
        this.productRepository = productRepository;
        this.importBillItemRepository = importBillItemRepository;
    }

    @Override
    public Response getAllImportBill() {
        Response response = new Response();
        try {
            List<ImportBillEntity> importBillEntityList = this.importBillRepository.findAll();
            if (importBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No importBill found");
            } else {
                List<ImportBillDTO> importBillDTOList = EntityToDTOMapper.mapImportBillEntityListToImportBillItemDTOList(importBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get all importBill");
                response.setImportBillList(importBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get all importBill: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getImportBillById(long importBillId) {
        Response response = new Response();
        try {
            Optional<ImportBillEntity> optionalImportBillEntity = this.importBillRepository.findById(importBillId);
            if (optionalImportBillEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("ImportBill id " + importBillId + " not found");
            } else {
                ImportBillEntity existImportBill = optionalImportBillEntity.get();
                ImportBillDTO importBillDTO = EntityToDTOMapper.mapImportBillEntityToImportBillDTO(existImportBill);
                response.setStatusCode(200);
                response.setMessage("Success get importBill by id");
                response.setImportBill(importBillDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get importBill by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getImportBillByIdPlusImportBillItemList(long importBillId) {
        Response response = new Response();
        try {
            Optional<ImportBillEntity> optionalImportBillEntity = this.importBillRepository.findById(importBillId);
            if (optionalImportBillEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("ImportBill id " + importBillId + " not found");
            } else {
                ImportBillEntity existImportBill = optionalImportBillEntity.get();
                ImportBillDTO importBillDTO = EntityToDTOMapper.mapImportBillEntityToImportBillDTOPlusImportBillItemList(existImportBill);
                response.setStatusCode(200);
                response.setMessage("Success get importBill by id");
                response.setImportBill(importBillDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get importBill by id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response createImportBill(CreateImportBillRequest createImportBillRequest) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountInCharge = this.accountRepository.findById(createImportBillRequest.getAccountInChargeId());
            Optional<ProviderEntity> optionalProviderEntity = this.providerRepository.findById(createImportBillRequest.getProviderId());
            if (optionalAccountInCharge.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account inCharge id " + createImportBillRequest.getAccountInChargeId() + " not found");
            } else if (optionalProviderEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Provider id " + createImportBillRequest.getProviderId() + " not found");
            } else {
                AccountEntity existAccountInCharge = optionalAccountInCharge.get();
                ProviderEntity existProvider = optionalProviderEntity.get();

                // lấy importBillEntity ra cho dễ làm
                ImportBillEntity importBillEntity = createImportBillRequest.getImportBillEntity();

                importBillEntity.setAccountInCharge(existAccountInCharge);
                importBillEntity.setProvider(existProvider);

                // lưu tạm thời ImportBillEntity
                ImportBillEntity savedImportBill = this.importBillRepository.save(importBillEntity);

                int totalPrice = 0;

                for (CreateImportBillItemRequest request : createImportBillRequest.getCreateImportBillItemRequestList()) {
                    Optional<ProductEntity> optionalProductEntity = this.productRepository.findById(request.getProductId());
                    if (optionalProductEntity.isEmpty()) {
                        response.setStatusCode(400);
                        response.setMessage("Product id " + request.getProductId() + " not found");
                    } else {
                        ProductEntity existProduct = optionalProductEntity.get();
                        ImportBillItemEntity importBillItemEntity = new ImportBillItemEntity();
                        importBillItemEntity.setImportBill(savedImportBill);
                        importBillItemEntity.setQuantity(request.getQuantity());
                        importBillItemEntity.setImportPrice(request.getImportPrice());
                        importBillItemEntity.setQuantity(request.getQuantity());
                        importBillItemEntity.setProduct(existProduct);
                        totalPrice += request.getImportPrice() * request.getQuantity();
                        this.importBillItemRepository.save(importBillItemEntity);
                    }
                }
                savedImportBill.setTotalPrice(totalPrice);
                ImportBillEntity savedImportBill2 = this.importBillRepository.save(savedImportBill);
                ImportBillDTO importBillDTO = EntityToDTOMapper.mapImportBillEntityToImportBillDTO(savedImportBill2);
                response.setStatusCode(200);
                response.setMessage("Success create importBill");
                response.setImportBill(importBillDTO);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error create importBill: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getImportBillByAccountInCharge(Long accountInChargeId) {
        Response response = new Response();
        try {
            Optional<AccountEntity> optionalAccountEntity = this.accountRepository.findById(accountInChargeId);
            if (optionalAccountEntity.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("Account inCharge id " + accountInChargeId + " not found");
            } else {
                List<ImportBillEntity> importBillEntityList = this.importBillRepository.findByAccountInCharge_Id(accountInChargeId);
                if (importBillEntityList.isEmpty()) {
                    response.setStatusCode(400);
                    response.setMessage("No importBill found");
                } else {
                    List<ImportBillDTO> importBillDTOList = EntityToDTOMapper.mapImportBillEntityListToImportBillItemDTOList(importBillEntityList);
                    response.setStatusCode(200);
                    response.setMessage("Success get importBill by account inCharge id");
                    response.setImportBillList(importBillDTOList);
                }
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get importBill by account inCharge id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response getImportBillByProviderId(Integer providerId) {
        Response response = new Response();
        try {
            List<ImportBillEntity> importBillEntityList = this.importBillRepository.findByProvider_Id(providerId);
            if (importBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No importBill found");
            } else {
                List<ImportBillDTO> importBillDTOList = EntityToDTOMapper.mapImportBillEntityListToImportBillItemDTOList(importBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success get importBill by provider id");
                response.setImportBillList(importBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get importBill by provider id: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findImportBillByProviderName(String name) {
        Response response = new Response();
        try {
            List<ImportBillEntity> importBillEntityList = this.importBillRepository.findByProviderNameContainingIgnoreCase(name);
            if (importBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No importBill found");
            } else {
                List<ImportBillDTO> importBillDTOList = EntityToDTOMapper.mapImportBillEntityListToImportBillItemDTOList(importBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find importBill by providerName");
                response.setImportBillList(importBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error get importBill by provider name: " + e.getMessage());
        }
        return response;
    }

    @Override
    public Response findImportBillByRange(LocalDateTime startDay, LocalDateTime endDay) {
        Response response = new Response();
        try {
            List<ImportBillEntity> importBillEntityList = this.importBillRepository.findByCreateAtBetween(startDay, endDay);
            if (importBillEntityList.isEmpty()) {
                response.setStatusCode(400);
                response.setMessage("No importBill found");
            } else {
                List<ImportBillDTO> importBillDTOList = EntityToDTOMapper.mapImportBillEntityListToImportBillItemDTOList(importBillEntityList);
                response.setStatusCode(200);
                response.setMessage("Success find importBill by date");
                response.setImportBillList(importBillDTOList);
            }
        } catch (Exception e) {
            response.setStatusCode(500);
            response.setMessage("Error find importBill by date: " + e.getMessage());
        }
        return response;
    }

    @Override
    public long calculateTotalImportPriceOfWeek() {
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

        return this.importBillRepository.calculateTotalImportBillPriceOfWeek(startOfWeek, endOfWeek);
    }
}
