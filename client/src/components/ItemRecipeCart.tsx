import { Card, Tag } from "antd";
import { HeartFilled, HeartOutlined, UserOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import type { AccountI, RecipeI } from "../utils/type.util";
import { editRecipes, statusPage } from "../redux/slices/recipes.slice";
import { editFavorite } from "../api/account.api";

type PropType = {
  recipe: RecipeI;
};

export default function ItemRecipeCart({ recipe }: PropType) {
  const { data: categories } = useAppSelector((state) => state.category);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;

  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(recipe.likes);

  useEffect(() => {
    if (accountNow && accountNow.favorites?.includes(recipe.id)) {
      setLiked(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLikeToggle = (id: number) => {
    if (accountNow) {
      if (liked) {
        setLiked(false);
        setLikes((prev) => prev - 1);
        accountNow.favorites = accountNow.favorites?.filter(
          (item) => item !== id
        );
        localStorage.setItem("token", JSON.stringify(accountNow));
      } else {
        setLiked(true);
        setLikes((prev) => prev + 1);
        accountNow.favorites = [...(accountNow.favorites || []), id];
        localStorage.setItem("token", JSON.stringify(accountNow));
      }
      dispatch(editFavorite({ userId: accountNow.id, recipeId: id }));
    }
  };

  return (
    <Card
      className="max-w-2xl h-[250px] overflow-hidden rounded-lg shadow-lg"
      styles={{ body: { padding: 0 } }}
    >
      <div className="flex flex-col md:flex-row">
        <div className="relative md:w-64 flex-shrink-0">
          <div className="absolute top-3 left-3 bg-orange-100 opacity-80 px-3 py-1 rounded-md flex items-center gap-2">
            <UserOutlined className="text-orange-500" />
            <span className="text-orange-500 text-sm font-medium">
              Community Recipes
            </span>
          </div>
          <img
            src={recipe.coverSrc}
            alt={recipe.name}
            className="w-full h-64 object-cover"
          />
        </div>

        <div className="flex-1 p-3 flex flex-col justify-around">
          <div>
            <div className="flex items-start justify-between mb-1">
              <button
                onClick={() => {
                  dispatch(editRecipes(recipe));
                  dispatch(statusPage(false));
                  navigate("recipesDetail");
                }}
                className="text-2xl text-start font-bold text-gray-800 flex-1"
              >
                {recipe.name}
              </button>
              <div className="flex items-center gap-2 ml-4">
                <button
                  className="cursor-pointer"
                  onClick={() => handleLikeToggle(recipe.id)}
                >
                  {liked ? (
                    <HeartFilled style={{ color: "red" }} />
                  ) : (
                    <HeartOutlined className="text-gray-400 text-xl" />
                  )}
                </button>
                <span className="text-gray-500">{likes}</span>
              </div>
            </div>

            <p className="text-gray-600 mb-3">{recipe.author}</p>

            {recipe.category.map((item) => {
              const category = categories.find((c) => c.id === item);
              return category ? (
                <Tag key={item} color="orange" className="mb-6">
                  {category.name}
                </Tag>
              ) : null;
            })}
          </div>

          <div className="grid grid-cols-5 gap-2 mt-2 pt-1 border-t border-gray-200">
            <div>
              <p className="text-gray-500 text-xs mb-1">by</p>
              <p className="text-gray-800 font-semibold">100 g</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Energy</p>
              <p className="text-gray-800 font-semibold">
                {recipe.totalEnergy} kcal
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Fat</p>
              <p className="text-gray-800 font-semibold">{recipe.totalFat} g</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Carbohydrate</p>
              <p className="text-gray-800 font-semibold">
                {recipe.totalCarbohydrate} g
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Protein</p>
              <p className="text-gray-800 font-semibold">
                {recipe.totalProtein} g
              </p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
