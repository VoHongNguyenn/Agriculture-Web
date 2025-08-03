import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import ApiService from "../service/ApiService";

// Hàm async để gọi API lấy thông tin tài khoản từ backend
export const fetchLoggedInAccount = createAsyncThunk(
  "auth/fetchLoggedInAccount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await ApiService.getLoggedInAccount(); // Gọi API từ backend
      // console.log("LoggedIn account from authSlice: ", response.account);
      return response.account;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// hàm lấy cart theo accountCustomerID
export const fetchCartByAccountCustomerId = createAsyncThunk(
  "auth/fetchCartByAccountCustomerId",
  async (accountId, { rejectWithValue }) => {
    try {
      const response = await ApiService.getCartByAccountCustomerId(accountId);
      // console.log("Account and cart in AuthSlice.js: ", response.account);
      return response.account.cart;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// hàm xoá một cartItem by id
export const deleteCartItem = createAsyncThunk(
  "auth/deleteCartItem",
  async (cartItemId, { rejectWithValue }) => {
    try {
      const response = await ApiService.deleteCartItemById(cartItemId);
      // console.log("Delete cartItem in AuthSlice: ", response);
      return response;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// hàm thay đổi số lượng một product trong cart
export const updateQuantityProductInCart = createAsyncThunk(
  "auth/updateQuantityProductInCart",
  async ({ cartItemId, newQuantity }, { rejectWithValue }) => {
    try {
      const response = await ApiService.updateCartItemQuantity(
        cartItemId,
        newQuantity
      );
      return response;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Tăng số lượng sản phẩm trong giỏ
export const increaseCartItemQuantity = createAsyncThunk(
  "auth/increaseCartItemQuantity",
  async (cartItemId, { rejectWithValue }) => {
    try {
      const response = await ApiService.increaseCartItemQuantity(cartItemId);
      return {
        cartItemId,
        statusCode: response.statusCode,
        message: response.message,
      };
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

// Giảm số lượng sản phẩm trong giỏ
export const decreaseCartItemQuantity = createAsyncThunk(
  "auth/decreaseCartItemQuantity",
  async (cartItemId, { rejectWithValue }) => {
    try {
      const response = await ApiService.decreaseCartItemQuantity(cartItemId);
      return {
        cartItemId,
        statusCode: response.statusCode,
        message: response.message,
      };
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  loggedInAccount: {
    id: 0,
    name: "",
    userName: "",
    email: "",
    avatar: "",
    role: "",
    phoneNumber: "",
    address: {
      addressDetail: "",
      village: "",
      district: "",
      province: "",
    },
  },
  cartList: { id: 0, totalQuantity: 0, cartItemDTOList: [] },
  status: "idle", // Thêm status để theo dõi trạng thái API
  error: null, // Thêm error để lưu thông báo lỗi
};

export const AuthSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    resetCart: (state) => {
      state.cartList = [];
    },
    logoutAccount: (state) => {
      state.loggedInAccount = null;
      state.cartList = { id: 0, totalQuantity: 0, cartItemDTOList: [] };
    },
  },
  extraReducers: (build) => {
    build
      // ========== FETCH LOGGED IN ACCOUNT ==========
      .addCase(fetchLoggedInAccount.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchLoggedInAccount.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.loggedInAccount = action.payload || {}; // Đảm bảo không undefined
      })
      .addCase(fetchLoggedInAccount.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        state.loggedInAccount = {}; // Đảm bảo không lỗi khi truy cập thuộc tính
      })
      // ========== FETCH CART AND ACCOUNT ==========
      .addCase(fetchCartByAccountCustomerId.fulfilled, (state, action) => {
        state.cartList = action.payload || {}; // Cập nhật giỏ hàng
      })
      .addCase(fetchCartByAccountCustomerId.rejected, (state, action) => {
        state.error = action.payload;
        state.cartList = {}; // Reset giỏ hàng nếu có lỗi
      })
      // ========== DELETE CART ITEM =========
      .addCase(deleteCartItem.pending, (state) => {
        state.status = "loading";
      })
      .addCase(deleteCartItem.fulfilled, (state, action) => {
        state.status = "succeeded";
        const deletedItemId = action.meta.arg;
        state.cartList.cartItemDTOList = state.cartList.cartItemDTOList.filter(
          (item) => item.id !== deletedItemId
        );
        // cập nhật lại totalQuantity của cart, nếu ko có thì sẽ ko tự động cập nhật toatlQuantity
        state.cartList.totalQuantity = state.cartList.cartItemDTOList.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
      })
      .addCase(deleteCartItem.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // ========== UPDATE QUANTITY PRODUCT IN CART ==========
      .addCase(updateQuantityProductInCart.pending, (state) => {
        state.status = "loading";
      })
      .addCase(updateQuantityProductInCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        // Lấy dữ liệu từ action.meta.arg (vì backend không trả về cartItem)
        const { cartItemId, newQuantity } = action.meta.arg;
        // Tìm sản phẩm trong giỏ hàng
        const existingItem = state.cartList.cartItemDTOList.find(
          (item) => item.id === cartItemId
        );
        if (existingItem) {
          if (newQuantity > 0) {
            // Cập nhật số lượng sản phẩm ngay lập tức
            existingItem.quantity = newQuantity;
          } else {
            // Nếu số lượng mới = 0, xoá sản phẩm khỏi giỏ hàng
            state.cartList.cartItemDTOList =
              state.cartList.cartItemDTOList.filter(
                (item) => item.id !== cartItemId
              );
          }
        }
        // Cập nhật tổng số lượng sản phẩm trong giỏ hàng
        state.cartList.totalQuantity = state.cartList.cartItemDTOList.reduce(
          (total, item) => total + item.quantity,
          0
        );
      })
      .addCase(updateQuantityProductInCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      // ====== INCREASE CART ITEM QUANTITY ======
      .addCase(increaseCartItemQuantity.fulfilled, (state, action) => {
        const { cartItemId, message } = action.payload;
        const index = state.cartList.cartItemDTOList.findIndex(
          (item) => item.id === cartItemId
        );
        if (index !== -1) {
          state.cartList.cartItemDTOList[index].quantity += 1;
        }
        // Cập nhật lại tổng số lượng
        state.cartList.totalQuantity = state.cartList.cartItemDTOList.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        console.log("Tăng số lượng thành công:", message);
      })
      // ====== DECREASE CART ITEM QUANTITY ======
      .addCase(decreaseCartItemQuantity.fulfilled, (state, action) => {
        const { cartItemId } = action.payload;

        const index = state.cartList.cartItemDTOList.findIndex(
          (item) => item.id === cartItemId
        );
        if (index !== -1) {
          const item = state.cartList.cartItemDTOList[index];
          if (item.quantity > 1) {
            item.quantity -= 1;
          } else {
            state.cartList.cartItemDTOList.splice(index, 1);
          }
        }
        // Cập nhật lại tổng số lượng
        state.cartList.totalQuantity = state.cartList.cartItemDTOList.reduce(
          (sum, item) => sum + item.quantity,
          0
        );
        // Optional: có thể log hoặc lưu message nếu muốn
        console.log("Giảm số lượng thành công:", action.payload.message);
      });
  },
});

export const { resetCart, logoutAccount } = AuthSlice.actions;
export default AuthSlice.reducer;
