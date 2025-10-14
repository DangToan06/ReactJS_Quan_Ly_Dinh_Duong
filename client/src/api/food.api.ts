import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axiosInstance";
import type { FoodI } from "../utils/type.util";
import axios from "axios";

interface RecipeQuery {
  category?: string;
  debounceSearch?: string;
  sortField?: string;
  order?: "asc" | "desc";
  page?: number;
  limit?: number;
}

const API_URL = "http://localhost:8000/foods";

export const getAllFoods = createAsyncThunk("food/getAllFoods", async () => {
  const response = await axiosInstance.get("foods");
  return response.data;
});

export const createFood = createAsyncThunk(
  "food/createFood",
  async (newFood: FoodI) => {
    const response = await axiosInstance.post("foods", newFood);
    return response.data;
  }
);

export const editFood = createAsyncThunk(
  "food/editFood",
  async ({ id, editFood }: { id: number; editFood: FoodI }) => {
    const response = await axiosInstance.patch(`foods/${id}`, editFood);
    return response.data;
  }
);

export const foodFeature = createAsyncThunk(
  "food/foodFeature",
  async (query: RecipeQuery = {}) => {
    const params = new URLSearchParams();

    if (query.category) params.append("category", query.category);
    if (query.debounceSearch) params.append("q", query.debounceSearch);
    if (query.sortField) {
      params.append("_sort", `macronutrients.${query.sortField.toLowerCase()}`);
      params.append("_order", query.order || "asc");
    }
    if (query.page) params.append("_page", query.page.toString());
    if (query.limit) params.append("_limit", query.limit.toString());

    const res = await axios.get<FoodI[]>(`${API_URL}?${params.toString()}`);

    const total = Number(res.headers["x-total-count"]) || res.data.length;

    return { data: res.data, total };
  }
);
