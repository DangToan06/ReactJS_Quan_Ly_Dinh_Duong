import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axiosInstance";

export const getAllCategory = createAsyncThunk(
  "category/getAllCategory",
  async () => {
    const response = await axiosInstance.get("categories");
    return response.data;
  }
);
