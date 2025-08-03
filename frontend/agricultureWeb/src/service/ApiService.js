import axios from "axios";

export default class ApiService {
  static BASE_URL = "http://localhost:8080/api";

  static getHeader() {
    const token = localStorage.getItem("token");
    return {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    };
  }

  // =================== AUTH ===================

  static async login(loginRequest) {
    const response = await axios.post(
      `${this.BASE_URL}/auth/login`,
      loginRequest
    );
    return response.data;
  }

  static logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  }

  static isAuthenticated() {
    const token = localStorage.getItem("token");
    return !!token;
  }

  static isAdmin() {
    const role = localStorage.getItem("role");
    return role === "ADMIN";
  }

  static isCustomer() {
    const role = localStorage.getItem("role");
    return role === "CUSTOMER";
  }

  static async getLoggedInAccount() {
    const response = await axios.get(
      `${this.BASE_URL}/accounts/getLoggedInAccountNotPassword`,
      {
        headers: this.getHeader(),
      }
    );
    return response.data;
  }

  // =================== ACCOUNT ===================

  static async getAllAccount() {
    const response = await axios.get(`${this.BASE_URL}/accounts`);
    return response.data;
  }

  static async getAccountById(accountId) {
    const response = await axios.get(`${this.BASE_URL}/accounts/${accountId}`);
    return response.data;
  }

  static async addAccount(account) {
    const response = await axios.post(
      `${this.BASE_URL}/accounts/addAccount`,
      account
    );
    return response.data;
  }

  static async updateAccount(accountId, newAccount) {
    const response = await axios.put(
      `${this.BASE_URL}/accounts/updateById/${accountId}`,
      newAccount
    );
    return response.data;
  }

  static async deleteAccountById(accountId) {
    const response = await axios.delete(
      `${this.BASE_URL}/accounts/deleteById/${accountId}`
    );
    return response.data;
  }

  static async changePassword(accountId, changePasswordRequest) {
    const response = await axios.put(
      `${this.BASE_URL}/accounts/changePassword/${accountId}`,
      changePasswordRequest
    );
    return response.data;
  }

  static async findAccountByNameContaining(name) {
    const response = await axios.get(
      `${this.BASE_URL}/accounts/findByNameContaining?name=${name}`
    );
    return response.data;
  }

  static async findAccountByRole(role) {
    const response = await axios.get(
      `${this.BASE_URL}/accounts/findByRole?role=${role}`
    );
    return response.data;
  }

  static async countCustomerAccount() {
    const response = await axios.get(
      `${this.BASE_URL}/accounts/countCustomerAccount`
    );
    return response.data;
  }

  // =================== CART ===================

  static async getCartByAccountCustomerId(accountId) {
    const response = await axios.get(
      `${this.BASE_URL}/accounts/getAccountPlusCart/${accountId}`
    );
    return response.data;
  }

  // =================== CART ITEM ===================

  static async deleteCartItemById(cartItemId) {
    const response = await axios.delete(
      `${this.BASE_URL}/cartItems/deleteById/${cartItemId}`
    );
    return response.data;
  }

  static async updateCartItemQuantity(cartItemId, newQuantity) {
    const response = await axios.put(
      `${this.BASE_URL}/cartItems/updateQuantity/${cartItemId}?quantity=${newQuantity}`
    );
    return response.data;
  }

  static async increaseCartItemQuantity(cartItemId) {
    const response = await axios.put(
      `${this.BASE_URL}/cartItems/increaseCartItemQuantity/${cartItemId}`
    );
    return response.data;
  }

  static async decreaseCartItemQuantity(cartItemId) {
    const response = await axios.put(
      `${this.BASE_URL}/cartItems/decreaseCartItemQuantity/${cartItemId}`
    );
    return response.data;
  }

  static async getCartItemByCartItemIds(cartItemIds) {
    const response = await axios.get(
      `${this.BASE_URL}/cartItems/getCartItemByCartItemIdList?cartItemIds=${cartItemIds}`
    );
    return response.data;
  }

  // =================== PRODUCT ===================

  static async getAllProduct() {
    const response = await axios.get(`${this.BASE_URL}/products`);
    return response.data;
  }

  static async getProductById(id) {
    const response = await axios.get(`${this.BASE_URL}/products/${id}`);
    return response.data;
  }

  static async addProduct(product, categoryid) {
    const response = await axios.post(
      `${this.BASE_URL}/products/addProduct/${categoryid}`,
      product
    );
    return response.data;
  }

  static async addProductToCart(addProductToCartRequest) {
    const response = await axios.post(
      `${this.BASE_URL}/products/addProductToCart`,
      addProductToCartRequest
    );
    return response.data;
  }

  static async getProductByCategoryId(categoryId) {
    const response = await axios.get(
      `${this.BASE_URL}/products/findByCategoryId/${categoryId}`
    );
    return response.data;
  }

  static async updateProduct(productId, product, categoryId) {
    const response = await axios.put(
      `${this.BASE_URL}/products/updateProduct/${productId}/${categoryId}`,
      product
    );
    return response.data;
  }

  static async deleteProductById(productId) {
    const response = await axios.delete(
      `${this.BASE_URL}/products/deleteById/${productId}`
    );
    return response.data;
  }

  static async findProductByNameContaining(name) {
    const response = await axios.get(
      `${this.BASE_URL}/products/findByNameContaining?name=${name}`
    );
    return response.data;
  }

  static async findProductByCategoryName(categoryName) {
    const response = await axios.get(
      `${this.BASE_URL}/products/getProductByCategoryName?categoryName=${categoryName}`
    );
    return response.data;
  }

  static async findTop10ProductOrderByPriceAsc() {
    const response = await axios.get(
      `${this.BASE_URL}/products/getTop10ProductOrderByPriceAsc`
    );
    return response.data;
  }

  // =================== CATEGORY ===================

  static async getAllCategory() {
    const response = await axios.get(`${this.BASE_URL}/categories`);
    return response.data;
  }

  static async getCategoryById(categoryId) {
    const response = await axios.get(
      `${this.BASE_URL}/categories/${categoryId}`
    );
    return response.data;
  }

  static async getCategoryByName(name) {
    const response = await axios.get(
      `${this.BASE_URL}/categories/getCategoryByName?name=${name}`
    );
    return response.data;
  }

  static async updateCategoryById(categoryId, newCategory) {
    const response = await axios.put(
      `${this.BASE_URL}/categories/updateCategory/${categoryId}`,
      newCategory
    );
    return response.data;
  }

  // =================== ORDER BILL ===================

  static async getAllOrderBill() {
    const response = await axios.get(`${this.BASE_URL}/orderBills`);
    return response.data;
  }

  static async getOrderBillById(orderBillId) {
    const response = await axios.get(
      `${this.BASE_URL}/orderBills/${orderBillId}`
    );
    return response.data;
  }

  static async getOrderBillByIdPlusOrderBillItems(orderBillId) {
    const response = await axios.get(
      `${this.BASE_URL}/orderBills/getOrderBillByIdPlusOrderBillItems/${orderBillId}`
    );
    return response.data;
  }

  static async getOrderBillByCustomerId(customerId) {
    const response = await axios.get(
      `${this.BASE_URL}/orderBills/getOrderBillByCustomerId/${customerId}`
    );
    return response.data;
  }

  static async createOrderBill(createOrderBillRequest) {
    const response = await axios.post(
      `${this.BASE_URL}/orderBills/addOrderBill`,
      createOrderBillRequest
    );
    return response.data;
  }

  static async findOrderBillByDate(startDate, endDate) {
    const response = await axios.get(
      `${this.BASE_URL}/orderBills/findByDateRange?startDay=${startDate}&endDay=${endDate}`
    );
    return response.data;
  }

  static async getOrderBillToday() {
    const response = await axios.get(
      `${this.BASE_URL}/orderBills/getOrderBillToday`
    );
    return response.data;
  }

  static async getTotalRevenueOfWeek() {
    const response = await axios.get(
      `${this.BASE_URL}/orderBills/getTotalRevenueOfWeek`
    );
    return response.data;
  }

  static async getOrderBillOfCurrentWeek() {
    const response = await axios.get(
      `${this.BASE_URL}/orderBills/getOrderBillOfCurrentWeek`
    );
    return response.data;
  }

  static async updateOrderBillStatus(updateStatusOrderBillRequest) {
    const response = await axios.put(
      `${this.BASE_URL}/orderBills/updateOrderBillStatus`,
      updateStatusOrderBillRequest
    );
    return response.data;
  }

  // =================== IMPORT BILL ===================

  static async getAllImportBill() {
    const response = await axios.get(`${this.BASE_URL}/importBills`);
    return response.data;
  }

  static async getImportBillById(importBillId) {
    const response = await axios.get(
      `${this.BASE_URL}/importBills/getByIdPlusImportBillItems/${importBillId}`
    );
    return response.data;
  }

  static async createImportBill(createImportBillRequest) {
    const response = await axios.post(
      `${this.BASE_URL}/importBills/createImportBill`,
      createImportBillRequest
    );
    return response.data;
  }

  static async findImportBillByDateRange(startDate, endDate) {
    const response = await axios.get(
      `${this.BASE_URL}/importBills/findByDateRange?startDay=${startDate}&endDay=${endDate}`
    );
    return response.data;
  }

  static async getTotalImportPriceOfWeek() {
    const response = await axios.get(
      `${this.BASE_URL}/importBills/getTotalImportPriceOfWeek`
    );
    return response.data;
  }

  // =================== PROVIDER ===================

  static async getAllProvider() {
    const response = await axios.get(`${this.BASE_URL}/providers`);
    return response.data;
  }

  static async getProviderById(providerId) {
    const response = await axios.get(
      `${this.BASE_URL}/providers/${providerId}`
    );
    return response.data;
  }

  static async addProvider(provider) {
    const response = await axios.post(
      `${this.BASE_URL}/providers/addProvider`,
      provider
    );
    return response.data;
  }

  static async updateProviderById(providerId, newProvider) {
    const response = await axios.put(
      `${this.BASE_URL}/providers/updateProvider/${providerId}`,
      newProvider
    );
    return response.data;
  }

  static async deleteProviderById(providerId) {
    const response = await axios.delete(
      `${this.BASE_URL}/providers/deleteById/${providerId}`
    );
    return response.data;
  }

  static async findProviderByNameContaining(providerName) {
    const response = await axios.get(
      `${this.BASE_URL}/providers/findByNameContaining?name=${providerName}`
    );
    return response.data;
  }
}
