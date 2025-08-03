import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import ApiService from "../service/ApiService";

export const fetchLoggedInAdminAccount = createAsyncThunk(
  "auth/fetchLoggedInAdminAccount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await ApiService.getLoggedInAccount();
      return response.account;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  loggedInAdminAccount: {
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
  status: "idle", // Thêm status để theo dõi trạng thái API
  error: null, // Thêm error để lưu thông báo lỗi
};

export const AdminSlice = createSlice({
  name: "admin",
  initialState: initialState,
  reducers: {
    logoutAccount: (state) => {
      state.loggedInAdminAccount = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ========== FETCH LOGGED IN ACCOUNT ==========
      .addCase(fetchLoggedInAdminAccount.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchLoggedInAdminAccount.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.loggedInAdminAccount = action.payload || {}; // Đảm bảo không undefined
      })
      .addCase(fetchLoggedInAdminAccount.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
        state.loggedInAdminAccount = {}; // Đảm bảo không lỗi khi truy cập thuộc tính
      });
  },
});

export const { logoutAccount } = AdminSlice.actions;
export default AdminSlice.reducer;
