import { createSlice } from "@reduxjs/toolkit";
import type { CategoryI, InitialStateType } from "../../utils/type.util";
import { getAllCategory } from "../../api/category.api";

const initialState: InitialStateType<CategoryI> = {
  status: "idle",
  data: [],
  error: null,
};

const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getAllCategory.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllCategory.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getAllCategory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default categorySlice.reducer;
