import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: true,
};

const toggleSidebarSlice = createSlice({
  name: "toggleSidebar",
  initialState,
  reducers: {
    toggle(state) {
      state.value = !state.value;
    },
  },
});

export const { toggle } = toggleSidebarSlice.actions;
export default toggleSidebarSlice.reducer;
