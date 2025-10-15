import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "./axiosInstance";
import type { AccountI } from "../utils/type.util";

export const getAllAccount = createAsyncThunk(
  "account/getAllAccount",
  async () => {
    const response = await axiosInstance.get("users");
    return response.data;
  }
);

export const createAccount = createAsyncThunk(
  "account/createAccount",
  async (newAccount: AccountI) => {
    const response = await axiosInstance.post("users", newAccount);
    return response.data;
  }
);

export const editFavorite = createAsyncThunk(
  "account/editFavorite",
  async ({ userId, recipeId }: { userId: number; recipeId: number }) => {
    const { data: user } = await axiosInstance.get(`users/${userId}`);

    const newFavorites = user.favorites.includes(recipeId)
      ? user.favorites.filter((id: number) => id !== recipeId)
      : [...user.favorites, recipeId];

    await axiosInstance.patch(`users/${userId}`, {
      favorites: newFavorites,
    });

    return { userId, recipeId };
  }
);
