import { configureStore } from "@reduxjs/toolkit";
import toggleSidebarSlice from "../slices/toggleSidebar.slice";
import modalFoodSlice from "../slices/modalFood.slice";
import accountSlice from "../slices/account.slice";
import foodSlice from "../slices/food.slice";
import recipeSlice from "../slices/recipes.slice";
import categorySlice from "../slices/category.slice";
import categoryFoodSlice from "../slices/categoryFood.slice";

const store = configureStore({
  reducer: {
    toggleSidebar: toggleSidebarSlice,
    modalFood: modalFoodSlice,
    accounts: accountSlice,
    food: foodSlice,
    recipe: recipeSlice,
    category: categorySlice,
    categoryFood: categoryFoodSlice,
  },
});

export default store;

// Get the type of our store variable
export type AppStore = typeof store;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore["getState"]>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = AppStore["dispatch"];
