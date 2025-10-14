import { createSlice } from "@reduxjs/toolkit";
import type { FoodI, InitialStateType } from "../../utils/type.util";
import {
  createFood,
  editFood,
  foodFeature,
  getAllFoods,
} from "../../api/food.api";

interface FoodState extends InitialStateType<FoodI> {
  total: number;
  page: number;
  limit: number;
}

const initialState: FoodState = {
  status: "idle",
  data: [],
  allData: [],
  error: null,
  total: 0,
  page: 1,
  limit: 5,
};

const foodSlice = createSlice({
  name: "food",
  initialState,
  reducers: {
    changePage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getAllFoods.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllFoods.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
      })
      .addCase(getAllFoods.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(foodFeature.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(createFood.fulfilled, (state, action) => {
        state.data.unshift(action.payload);
      })
      .addCase(editFood.fulfilled, (state, action) => {
        state.data = state.data.map((b) =>
          b.id === action.payload.id ? { ...b, ...action.payload } : b
        );
      });
  },
});
export const { changePage } = foodSlice.actions;
export default foodSlice.reducer;
