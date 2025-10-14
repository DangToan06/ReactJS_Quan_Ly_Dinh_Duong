import { createSlice } from "@reduxjs/toolkit";
import type { FoodI } from "../../utils/type.util";

interface initialStateModalFood {
  value: boolean;
  typeModal: "EDIT" | "ADD" | null;
  food: FoodI | null;
}

const initialState: initialStateModalFood = {
  value: false,
  typeModal: null,
  food: null,
};

const modalFoodSlice = createSlice({
  name: "modalFood",
  initialState,
  reducers: {
    changeStatusModalFood(state) {
      state.value = !state.value;
    },
    changeTypeEdit(state) {
      state.typeModal = "EDIT";
    },
    changeTypeAdd(state) {
      state.typeModal = "ADD";
    },
    getDetailFood(state, action) {
      state.food = action.payload;
    },
    createFood(state) {
      state.food = null;
    },
  },
});

export const {
  changeStatusModalFood,
  changeTypeEdit,
  changeTypeAdd,
  getDetailFood,
  createFood,
} = modalFoodSlice.actions;
export default modalFoodSlice.reducer;
