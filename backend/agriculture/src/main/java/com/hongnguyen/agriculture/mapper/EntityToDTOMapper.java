package com.hongnguyen.agriculture.mapper;

import com.hongnguyen.agriculture.dto.*;
import com.hongnguyen.agriculture.entity.*;
import com.hongnguyen.agriculture.enums.AccountRole;

import java.util.List;
import java.util.stream.Collectors;

public class EntityToDTOMapper {

    public static AddressDTO mapAddressEntityToAddressDTO(AddressEntity addressEntity) {
        AddressDTO addressDTO = new AddressDTO();
        addressDTO.setId(addressEntity.getId());
        addressDTO.setAddressDetail(addressEntity.getAddressDetail());
        addressDTO.setVillage(addressEntity.getVillage());
        addressDTO.setDistrict(addressEntity.getDistrict());
        addressDTO.setProvince(addressEntity.getProvince());
        addressDTO.setCreatedAt(addressEntity.getCreatedAt());
        return addressDTO;
    }

    public static List<AddressDTO> mapAddressEntityListToAddressDTOList(List<AddressEntity> addressEntityList) {
        return addressEntityList.stream().map(EntityToDTOMapper::mapAddressEntityToAddressDTO)
                .collect(Collectors.toList());
    }

    public static AccountDTO mapAccountEntityToAccountDTO(AccountEntity accountEntity) {
        AccountDTO accountDTO = new AccountDTO();
        accountDTO.setId(accountEntity.getId());
        accountDTO.setName(accountEntity.getName());
        accountDTO.setEmail(accountEntity.getEmail());
        accountDTO.setUserName(accountEntity.getUserNameForDisplay());
        accountDTO.setAvatar(accountEntity.getAvatar());
        accountDTO.setPhoneNumber(accountEntity.getPhoneNumber());
        accountDTO.setRole(String.valueOf(accountEntity.getRole()));
        accountDTO.setCreateAt(accountEntity.getCreateAt());
        accountDTO.setUpdateAt(accountEntity.getUpdateAt());
        AddressDTO addressDTO = mapAddressEntityToAddressDTO(accountEntity.getAddress());
        accountDTO.setAddress(addressDTO);
        return accountDTO;
    }

    public static List<AccountDTO> mapAccountEntityListToAccountDTOList(List<AccountEntity> accountEntityList) {
        return accountEntityList.stream().map(EntityToDTOMapper::mapAccountEntityToAccountDTO)
                .collect(Collectors.toList());
    }

    public static CategoryDTO mapCategoryEntityToCategoryDTO(CategoryEntity categoryEntity) {
        CategoryDTO categoryDTO = new CategoryDTO();
        categoryDTO.setId(categoryEntity.getId());
        categoryDTO.setCategoryName(categoryEntity.getCategoryName());
        categoryDTO.setCreateAt(categoryEntity.getCreateAt());
        categoryDTO.setUpdateAt(categoryEntity.getUpdateAt());
        return categoryDTO;
    }

    public static List<CategoryDTO> mapCategoryEntityListToCategoryDTOList(List<CategoryEntity> categoryEntityList) {
        return categoryEntityList.stream().map(EntityToDTOMapper::mapCategoryEntityToCategoryDTO)
                .collect(Collectors.toList());
    }

    public static ProductDTO mapProductEntityToProductDTO(ProductEntity productEntity) {
        ProductDTO productDTO = new ProductDTO();
        productDTO.setId(productEntity.getId());
        productDTO.setProductName(productEntity.getProductName());
        productDTO.setImage(productEntity.getImage());
        productDTO.setPrice(productEntity.getPrice());
        productDTO.setQuantity(productEntity.getQuantity());
        productDTO.setUnit(productEntity.getUnit());
        productDTO.setDescription(productEntity.getDescription());
        productDTO.setCreateAt(productEntity.getCreateAt());
        productDTO.setUpdateAt(productEntity.getUpdateAt());
        productDTO.setCategoryName(productEntity.getCategory().getCategoryName());
        return productDTO;
    }

    public static List<ProductDTO> mapProductEntityListToProductDTOList(List<ProductEntity> productEntityList) {
        return productEntityList.stream().map(EntityToDTOMapper::mapProductEntityToProductDTO)
                .collect(Collectors.toList());
    }
    // =================== ORDER BILL ITEM ===================

    public static OrderBillItemDTO mapOrderBillItemEntityToOrderBillItemDTO(OrderBillItemEntity orderBillItemEntity) {
        OrderBillItemDTO orderBillItemDTO = new OrderBillItemDTO();
        orderBillItemDTO.setId(orderBillItemEntity.getId());
        orderBillItemDTO.setQuantity(orderBillItemEntity.getQuantity());
        orderBillItemDTO.setSalePriceOfProduct(orderBillItemEntity.getSalePriceOfProduct());
        orderBillItemDTO.setProductName(orderBillItemEntity.getProduct().getProductName());
        orderBillItemDTO.setProductImage(orderBillItemEntity.getProduct().getImage());
        orderBillItemDTO.setProductUnit(orderBillItemEntity.getProduct().getUnit());
        return orderBillItemDTO;
    }

    public static List<OrderBillItemDTO> mapOrderBillItemEntityListToOrderBillItemDTOList(List<OrderBillItemEntity> orderBillItemEntityList) {
        return orderBillItemEntityList.stream().map(EntityToDTOMapper::mapOrderBillItemEntityToOrderBillItemDTO)
                .collect(Collectors.toList());
    }

    // =================== ORDER BILL ===================

    public static OrderBillDTO mapOrderBillEntityToOrderBillDTO(OrderBillEntity orderBillEntity) {
        OrderBillDTO orderBillDTO = new OrderBillDTO();
        orderBillDTO.setId(orderBillEntity.getId());
        orderBillDTO.setStatus(orderBillEntity.getStatus());
        orderBillDTO.setTotalPrice(orderBillEntity.getTotalPrice());
        orderBillDTO.setCreateAt(orderBillEntity.getCreateAt());
        orderBillDTO.setCustomerId(orderBillEntity.getCustomer().getId());
        orderBillDTO.setCustomerName(orderBillEntity.getCustomer().getName());
        orderBillDTO.setCustomerAvatar(orderBillEntity.getCustomer().getAvatar());
        if (orderBillEntity.getStaff() != null) {
            orderBillDTO.setStaffId(orderBillEntity.getStaff().getId());
            orderBillDTO.setStaffName(orderBillEntity.getStaff().getName());
            orderBillDTO.setStaffAvatar(orderBillEntity.getStaff().getAvatar());
        } else {
            orderBillDTO.setStaffId(null);
            orderBillDTO.setStaffName(null);
            orderBillDTO.setStaffAvatar(null);
        }
        return orderBillDTO;
    }

    public static List<OrderBillDTO> mapOrderBillEntityListToOrderBillDTOList(List<OrderBillEntity> orderBillEntityList) {
        return orderBillEntityList.stream().map(EntityToDTOMapper::mapOrderBillEntityToOrderBillDTO)
                .collect(Collectors.toList());
    }

    public static CartItemDTO mapCartItemEntityToCartItemDTO(CartItemEntity cartItemEntity) {
        CartItemDTO cartItemDTO = new CartItemDTO();
        cartItemDTO.setId(cartItemEntity.getId());
        cartItemDTO.setProductId(cartItemEntity.getProduct().getId());
        cartItemDTO.setProductName(cartItemEntity.getProduct().getProductName());
        cartItemDTO.setProductPrice(cartItemEntity.getProduct().getPrice());
        cartItemDTO.setProductImage(cartItemEntity.getProduct().getImage());
        cartItemDTO.setQuantity(cartItemEntity.getQuantity());
        return cartItemDTO;
    }

    public static List<CartItemDTO> mapCartItemEntityListToCartItemDTOList(List<CartItemEntity> cartItemEntityList) {
        return cartItemEntityList.stream().map(EntityToDTOMapper::mapCartItemEntityToCartItemDTO)
                .collect(Collectors.toList());
    }

    public static CartDTO mapCartEntityToCartDTO(CartEntity cartEntity) {
        CartDTO cartDTO = new CartDTO();
        cartDTO.setId(cartEntity.getId());
        cartDTO.setTotalQuantity(cartEntity.getTotalQuantity());
        List<CartItemDTO> cartItemDTOList = EntityToDTOMapper.mapCartItemEntityListToCartItemDTOList(cartEntity.getCartItemEntityList());
        cartDTO.setCartItemDTOList(cartItemDTOList);
        return cartDTO;
    }

    // ========== PROVIDER ==========

    public static ProviderDTO mapProviderEntityToProviderDTO(ProviderEntity providerEntity) {
        ProviderDTO providerDTO = new ProviderDTO();
        providerDTO.setId(providerEntity.getId());
        providerDTO.setName(providerEntity.getName());
        providerDTO.setImage(providerEntity.getImage());
        providerDTO.setNumberPhone(providerEntity.getNumberPhone());
        providerDTO.setAddress(providerEntity.getAddress());
        return providerDTO;
    }

    public static List<ProviderDTO> mapProviderEntityListToProviderDTOList(List<ProviderEntity> providerEntityList) {
        return providerEntityList.stream().map(EntityToDTOMapper::mapProviderEntityToProviderDTO)
                .collect(Collectors.toList());
    }

    // ========== IMPORT BILL ITEM ==========

    public static ImportBillItemDTO mapImportBillItemEntityToImportBillItemDTO(ImportBillItemEntity importBillItemEntity) {
        ImportBillItemDTO importBillItemDTO = new ImportBillItemDTO();
        importBillItemDTO.setId(importBillItemEntity.getId());
        importBillItemDTO.setQuantity(importBillItemEntity.getQuantity());
        importBillItemDTO.setImportPrice(importBillItemEntity.getImportPrice());
        importBillItemDTO.setProductName(importBillItemEntity.getProduct().getProductName());
        importBillItemDTO.setProductImage(importBillItemEntity.getProduct().getImage());
        importBillItemDTO.setProductUnit(importBillItemEntity.getProduct().getUnit());
        return importBillItemDTO;
    }

    public static List<ImportBillItemDTO> mapImportBillItemEntityListToImportBillItemDTOList(List<ImportBillItemEntity> importBillItemEntityList) {
        return importBillItemEntityList.stream().map(EntityToDTOMapper::mapImportBillItemEntityToImportBillItemDTO)
                .collect(Collectors.toList());
    }

    // ========== IMPORT BILL ==========

    public static ImportBillDTO mapImportBillEntityToImportBillDTO(ImportBillEntity importBillEntity) {
        ImportBillDTO importBillDTO = new ImportBillDTO();
        importBillDTO.setId(importBillEntity.getId());
        importBillDTO.setTotalPrice(importBillEntity.getTotalPrice());
        importBillDTO.setCreateAt(importBillEntity.getCreateAt());
        importBillDTO.setAccountInChargeId(importBillEntity.getAccountInCharge().getId());
        importBillDTO.setAccountInChargeName(importBillEntity.getAccountInCharge().getName());
        importBillDTO.setAccountInChargeAvatar(importBillEntity.getAccountInCharge().getAvatar());
        importBillDTO.setProviderId(importBillEntity.getProvider().getId());
        importBillDTO.setProviderName(importBillEntity.getProvider().getName());
        importBillDTO.setProviderAvatar(importBillEntity.getProvider().getImage());
        return importBillDTO;
    }

    public static List<ImportBillDTO> mapImportBillEntityListToImportBillItemDTOList(List<ImportBillEntity> importBillEntityList) {
        return importBillEntityList.stream().map(EntityToDTOMapper::mapImportBillEntityToImportBillDTO)
                .collect(Collectors.toList());
    }

    // ========== FLEX ==========

    public static AccountDTO mapAccountEntityToAccountDTOPlusCartDTO(AccountEntity accountEntity) {
        AccountDTO accountDTO = new AccountDTO();
        accountDTO.setId(accountEntity.getId());
        accountDTO.setName(accountEntity.getName());
        accountDTO.setEmail(accountEntity.getEmail());
        accountDTO.setUserName(accountEntity.getUserNameForDisplay());
        accountDTO.setAvatar(accountEntity.getAvatar());
        accountDTO.setPhoneNumber(accountEntity.getPhoneNumber());
        accountDTO.setRole(String.valueOf(accountEntity.getRole()));
        accountDTO.setCreateAt(accountEntity.getCreateAt());
        accountDTO.setUpdateAt(accountEntity.getUpdateAt());

        if (accountEntity.getRole().equals(AccountRole.CUSTOMER) && accountEntity.getCart() != null) {
            CartDTO cartDTO = EntityToDTOMapper.mapCartEntityToCartDTO(accountEntity.getCart());
            accountDTO.setCart(cartDTO);
        }

        return accountDTO;
    }

    public static ImportBillDTO mapImportBillEntityToImportBillDTOPlusImportBillItemList(ImportBillEntity importBillEntity) {
        ImportBillDTO importBillDTO = new ImportBillDTO();
        importBillDTO.setId(importBillEntity.getId());
        importBillDTO.setTotalPrice(importBillEntity.getTotalPrice());
        importBillDTO.setCreateAt(importBillEntity.getCreateAt());
        importBillDTO.setAccountInChargeId(importBillEntity.getAccountInCharge().getId());
        importBillDTO.setAccountInChargeName(importBillEntity.getAccountInCharge().getName());
        importBillDTO.setAccountInChargeAvatar(importBillEntity.getAccountInCharge().getAvatar());
        importBillDTO.setProviderId(importBillEntity.getProvider().getId());
        importBillDTO.setProviderName(importBillEntity.getProvider().getName());
        importBillDTO.setProviderAvatar(importBillEntity.getProvider().getImage());
        if (importBillEntity.getImportBillItems() != null) {
            List<ImportBillItemDTO> importBillItemDTOList = EntityToDTOMapper.mapImportBillItemEntityListToImportBillItemDTOList(importBillEntity.getImportBillItems());
            importBillDTO.setImportBillItemDTOList(importBillItemDTOList);
        }
        return importBillDTO;
    }

    public static  OrderBillDTO mapOrderBillEntityToOrderBillDTOPlusOrderBillItemDTOList(OrderBillEntity orderBillEntity){
        OrderBillDTO orderBillDTO = new OrderBillDTO();
        orderBillDTO.setId(orderBillEntity.getId());
        orderBillDTO.setStatus(orderBillEntity.getStatus());
        orderBillDTO.setTotalPrice(orderBillEntity.getTotalPrice());
        orderBillDTO.setCreateAt(orderBillEntity.getCreateAt());
        orderBillDTO.setCustomerId(orderBillEntity.getCustomer().getId());
        orderBillDTO.setCustomerName(orderBillEntity.getCustomer().getName());
        orderBillDTO.setCustomerAvatar(orderBillEntity.getCustomer().getAvatar());
        if (orderBillEntity.getStaff() != null) {
            orderBillDTO.setStaffId(orderBillEntity.getStaff().getId());
            orderBillDTO.setStaffName(orderBillEntity.getStaff().getName());
            orderBillDTO.setStaffAvatar(orderBillEntity.getStaff().getAvatar());
        } else {
            orderBillDTO.setStaffId(null);
            orderBillDTO.setStaffName(null);
            orderBillDTO.setStaffAvatar(null);
        }
        if (orderBillEntity.getOrderBillItemEntityList() != null){
            List<OrderBillItemDTO> orderBillItemDTOList = EntityToDTOMapper.
                    mapOrderBillItemEntityListToOrderBillItemDTOList(orderBillEntity.getOrderBillItemEntityList());
            orderBillDTO.setOrderBillItemDTOList(orderBillItemDTOList);
        }
        return orderBillDTO;
    }
}
