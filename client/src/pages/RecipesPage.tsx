import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
// import MainRecipes from "../components/recipes/MainRecipes";
import { Outlet } from "react-router-dom";

export default function RecipesPage() {
  return (
    <div>
      <div className="flex">
        <div>
          <Sidebar></Sidebar>
        </div>
        <div className="w-[100%]">
          <div className="sticky top-0 z-10">
            <Navbar></Navbar>
          </div>
          {/* <MainRecipes></MainRecipes> */}
          <Outlet></Outlet>
        </div>
      </div>
    </div>
  );
}
