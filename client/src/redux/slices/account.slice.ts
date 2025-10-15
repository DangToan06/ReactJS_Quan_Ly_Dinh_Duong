import { createSlice } from "@reduxjs/toolkit";
import type { AccountI, InitialStateType } from "../../utils/type.util";
import {
  createAccount,
  editFavorite,
  getAllAccount,
} from "../../api/account.api";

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
      })
      .addCase(editFavorite.fulfilled, (state, action) => {
        const { userId, recipeId } = action.payload;
        const user = state.data.find((u) => u.id === userId);
        if (!user) return;
        const favorites = user.favorites || [];
        if (favorites.includes(recipeId)) {
          user.favorites = favorites.filter((id) => id !== recipeId);
        } else {
          user.favorites = [...favorites, recipeId];
        }
      });
  },
});

export default accountSlice.reducer;
