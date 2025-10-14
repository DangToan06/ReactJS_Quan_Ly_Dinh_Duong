import { createSlice } from "@reduxjs/toolkit";
import type { AccountI, InitialStateType } from "../../utils/type.util";
import { createAccount, getAllAccount } from "../../api/account.api";

const initialState: InitialStateType<AccountI> = {
  status: "idle",
  data: [],
  error: null,
};

const accountSlice = createSlice({
  name: "account",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllAccount.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllAccount.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getAllAccount.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createAccount.fulfilled, (state, action) => {
        state.data.push(action.payload);
        console.log(action);
      });
  },
});

export default accountSlice.reducer;
