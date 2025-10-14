import { createSlice } from "@reduxjs/toolkit";
import type { CategoryI, InitialStateType } from "../../utils/type.util";
import { getAllCategoryFood } from "../../api/categoryFood.api";

const initialState: InitialStateType<CategoryI> = {
  status: "idle",
  data: [],
  error: null,
};

const categoryFoodSlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllCategoryFood.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllCategoryFood.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getAllCategoryFood.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default categoryFoodSlice.reducer;
