import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: true,
};

const statusItemCartSlice = createSlice({
  name: "statusItemCart",
  initialState,
  reducers: {
    statusCart(state) {
      state.value = !state.value;
    },
  },
});

export const { statusCart } = statusItemCartSlice.actions;
export default statusItemCartSlice.reducer;
