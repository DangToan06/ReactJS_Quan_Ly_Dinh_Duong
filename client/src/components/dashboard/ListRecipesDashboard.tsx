import { useEffect, useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import Feature from "../Feature";
import ItemRecipeCart from "../ItemRecipeCart";
import PaginationPage from "../PaginationPage";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import type { AccountI, RecipeI } from "../../utils/type.util";
import { getAllCategory } from "../../api/category.api";

export default function ListRecipesDashboard() {
  const { data: recipes, status } = useAppSelector((state) => state.recipe);
  const { data: categories } = useAppSelector((state) => state.category);
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;

  const dispatch = useAppDispatch();

  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const startIndex = (current - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  const handleCurrent = (page: number) => {
    setCurrent(page);
  };

  const handleLikeItem = (recipes: RecipeI[], account: AccountI): RecipeI[] => {
    const favoriteSet = new Set(account.favorites);

    const likedRecipes = recipes.filter((recipe) => favoriteSet.has(recipe.id));

    return likedRecipes;
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  let likeRecipes: RecipeI[] = [];
  if (accountNow) {
    likeRecipes = handleLikeItem(recipes, accountNow);
  }

  const currentData = useMemo(() => {
    return likeRecipes.slice(startIndex, endIndex);
  }, [likeRecipes, startIndex, endIndex]);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(getAllCategory());
    }
    setCurrent(1);
    setPageSize(8);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="bg-white px-3 rounded-[5px]">
      <div className="p-[15px]">
        <h3 className="text-2xl">Recipes</h3>
        <p className="text-gray-500">Create, check and update recipes</p>
      </div>
      <Feature></Feature>
      <div className="flex justify-center">
        {status === "pending" ? (
          <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
        ) : (
          <></>
        )}
      </div>

      <div className="grid md:grid-cols-2 sm:grid-cols-1 gap-4 items-start ml-2 pb-8">
        {currentData.map((item) => (
          <ItemRecipeCart key={item.id} recipe={item} />
        ))}
      </div>
      <div className="pb-3 w-[100%] flex justify-end">
        <PaginationPage
          current={current}
          pageSize={pageSize}
          length={likeRecipes.length}
          handleCurrent={handleCurrent}
        ></PaginationPage>
      </div>
    </div>
  );
}
