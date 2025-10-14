import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axiosInstance";

export const getAllCategoryFood = createAsyncThunk(
  "categoryFood/getAllCategoryFood",
  async () => {
    const response = await axiosInstance.get("categoryFoods");
    return response.data;
  }
);
