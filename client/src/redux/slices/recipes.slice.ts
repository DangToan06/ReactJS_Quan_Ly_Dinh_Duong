import { createSlice } from "@reduxjs/toolkit";
import type { InitialStateType, RecipeI } from "../../utils/type.util";
import {
  createRecipes,
  getAllRecipes,
  recipesFeature,
} from "../../api/recipe.api";

interface RecipeState extends InitialStateType<RecipeI> {
  total: number;
  page: number;
  limit: number;
}

const initialState: RecipeState = {
  status: "idle",
  data: [],
  allData: [],
  error: null,
  recipe: null,
  isAdd: true,
  newRecipes: {
    id: Math.ceil(Math.random() * 100000),
    coverSrc: "",
    name: "",
    description: "",
    author: "",
    totalTime: "",
    preparationTime: "",
    finalWeight: 0,
    portions: 0,
    ingredients: [],
    cookingMethods: [],
    category: [],
    likes: 0,
    totalEnergy: 0,
    totalFat: 0,
    totalCarbohydrate: 0,
    totalProtein: 0,
  },
  total: 0,
  page: 1,
  limit: 5,
};

const recipeSlice = createSlice({
  name: "recipes",
  initialState,
  reducers: {
    editRecipes(state, action) {
      state.recipe = action.payload;
    },
    statusPage(state, action) {
      state.isAdd = action.payload;
    },
    createNewRecipes(state, action) {
      state.newRecipes = action.payload;
      // console.log(state.newRecipes);
    },
    setNewREcipes(state) {
      state.newRecipes = {
        id: Math.ceil(Math.random() * 100000),
        coverSrc: "",
        name: "",
        description: "",
        author: "",
        totalTime: "",
        preparationTime: "",
        finalWeight: 0,
        portions: 0,
        ingredients: [],
        cookingMethods: [],
        category: [],
        likes: 0,
        totalEnergy: 0,
        totalFat: 0,
        totalCarbohydrate: 0,
        totalProtein: 0,
      };
    },
    changePage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getAllRecipes.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getAllRecipes.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload;
        state.allData = action.payload;
        state.total = action.payload.total;
      })
      .addCase(getAllRecipes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(recipesFeature.fulfilled, (state, action) => {
        state.status = "success";
        state.data = action.payload.data;
        state.total = action.payload.total;
      })
      .addCase(createRecipes.fulfilled, (state, action) => {
        state.data.unshift(action.payload);
        state.status = "success";
      });
  },
});

export const {
  editRecipes,
  statusPage,
  createNewRecipes,
  setNewREcipes,
  changePage,
} = recipeSlice.actions;
export default recipeSlice.reducer;
