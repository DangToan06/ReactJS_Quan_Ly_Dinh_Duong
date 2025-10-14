import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axiosInstance";
import type { RecipeI } from "../utils/type.util";
import axios from "axios";

interface RecipeQuery {
  category?: string;
  debounceSearch?: string;
  sortField?: string;
  order?: "asc" | "desc";
  page?: number;
  limit?: number;
}

const API_URL = "http://localhost:8000/recipes";

export const getAllRecipes = createAsyncThunk(
  "recipes/getAllRecipe",
  async () => {
    const response = await axiosInstance.get("recipes");
    return response.data;
  }
);

export const createRecipes = createAsyncThunk(
  "recipes/createRecipe",
  async (newRecipes: RecipeI) => {
    const response = await axiosInstance.post("recipes", newRecipes);
    return response.data;
  }
);

export const recipesFeature = createAsyncThunk(
  "recipes/recipesFeature",
  async (query: RecipeQuery = {}) => {
    const params = new URLSearchParams();

    if (query.category) params.append("category_like", query.category);
    if (query.debounceSearch) params.append("q", query.debounceSearch);

    if (query.sortField) {
      params.append("_sort", `total${query.sortField}`);
      params.append("_order", query.order || "asc");
    }
    if (query.page) params.append("_page", query.page.toString());
    if (query.limit) params.append("_limit", query.limit.toString());

    const res = await axios.get<RecipeI[]>(`${API_URL}?${params.toString()}`);

    const total = Number(res.headers["x-total-count"]) || res.data.length;

    return { data: res.data, total };
  }
);
