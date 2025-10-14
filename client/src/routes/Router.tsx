import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import Register from "../pages/Register";
import FoodPage from "../pages/FoodPage";
import DashBoard from "../pages/Dashboard";
import RecipesPage from "../pages/RecipesPage";
import MainRecipes from "../components/recipes/MainRecipes";
import MainRecipeChildren from "../components/recipeChildren/MainRecipeChildren";
import MainDashboard from "../components/dashboard/MainDashboard";
import PrivateRouter from "./PrivateRouter";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login></Login>,
  },
  {
    path: "*",
    element: <NotFound></NotFound>,
  },
  {
    path: "/register",
    element: <Register></Register>,
  },
  {
    path: "/login",
    element: <Login></Login>,
  },
  {
    path: "/home",
    element: (
      <PrivateRouter>
        <DashBoard></DashBoard>
      </PrivateRouter>
    ),
    children: [
      {
        index: true,
        element: (
          <PrivateRouter>
            <MainDashboard></MainDashboard>
          </PrivateRouter>
        ),
      },
      {
        path: "recipesDetail",
        element: (
          <PrivateRouter>
            <MainRecipeChildren></MainRecipeChildren>
          </PrivateRouter>
        ),
      },
      {
        path: "recipesAdd",
        element: (
          <PrivateRouter>
            <MainRecipeChildren></MainRecipeChildren>
          </PrivateRouter>
        ),
      },
    ],
  },
  {
    path: "/foods",
    element: (
      <PrivateRouter>
        <FoodPage></FoodPage>
      </PrivateRouter>
    ),
  },
  {
    path: "/recipes",
    element: (
      <PrivateRouter>
        <RecipesPage></RecipesPage>
      </PrivateRouter>
    ),
    children: [
      {
        index: true,
        element: (
          <PrivateRouter>
            <MainRecipes></MainRecipes>
          </PrivateRouter>
        ),
      },
      {
        path: "recipesDetail",
        element: (
          <PrivateRouter>
            <MainRecipeChildren></MainRecipeChildren>
          </PrivateRouter>
        ),
      },
      {
        path: "recipesAdd",
        element: (
          <PrivateRouter>
            <MainRecipeChildren></MainRecipeChildren>
          </PrivateRouter>
        ),
      },
    ],
  },
]);

export default router;
