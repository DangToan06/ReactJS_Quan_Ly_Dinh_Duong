import { LoadingOutlined, PlusOutlined } from "@ant-design/icons";
import Feature from "../Feature";
import ItemRecipeCart from "../ItemRecipeCart";
import PaginationPage from "../PaginationPage";
import FavoriteFood from "./FavoriteFood";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { useEffect, useState } from "react";

import { Spin } from "antd";
import {
  editRecipes,
  setNewREcipes,
  statusPage,
} from "../../redux/slices/recipes.slice";

export default function ListRecipes() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data: recipes, status } = useAppSelector((state) => state.recipe);

  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const startIndex = (current - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = recipes.slice(startIndex, endIndex);

  const handleCurrent = (page: number) => {
    setCurrent(page);
  };

  useEffect(() => {
    setCurrent(1);
    setPageSize(8);
  }, []);

  useEffect(() => {
    const maxIndex = Math.max(recipes.length - 1, 0);
    if (startIndex > maxIndex) {
      setCurrent(1);
    }
  }, [recipes, startIndex]);

  return (
    <div className="bg-white px-3 ml-2 rounded-[5px]">
      <div className="p-[15px] flex justify-between items-center">
        <div>
          <h3 className="text-2xl">Recipes</h3>
          <p className="text-gray-500">Create, check and update recipes</p>
        </div>
        <div>
          <button
            onClick={() => {
              navigate("recipesAdd");
              dispatch(editRecipes(null));
              dispatch(statusPage(true));
              dispatch(setNewREcipes());
            }}
            className="cursor-pointer p-0.5 w-[30px] rounded-[5px] hover:bg-[#f0f0f0] active:bg-green-200"
          >
            <PlusOutlined />
          </button>
        </div>
      </div>
      <Feature></Feature>
      <FavoriteFood></FavoriteFood>
      <div className="flex justify-center">
        {status === "pending" ? (
          <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
        ) : (
          <></>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start pb-8">
        {currentData.map((item) => (
          <ItemRecipeCart key={item.id} recipe={item} />
        ))}
      </div>
      <div className="pb-3 w-[100%] flex justify-end">
        <PaginationPage
          current={current}
          pageSize={pageSize}
          length={recipes.length}
          handleCurrent={handleCurrent}
        ></PaginationPage>
      </div>
    </div>
  );
}
