import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authLogin } from "./authApi";

export const authLoginAsync = createAsyncThunk(
  "auth/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const data = await authLogin(email, password);
      return data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err?.response?.data);
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder

      .addCase(authLoginAsync.pending, (state) => {
        state.loading = true;
      })
      .addCase(authLoginAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;

        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("refresh_token", action.payload.refresh_token);
      })
      .addCase(authLoginAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
  },
});

export default authSlice.reducer;
