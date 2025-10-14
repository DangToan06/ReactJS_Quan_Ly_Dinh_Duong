import React, { useState, useEffect } from "react";
import { EditFilled } from "@ant-design/icons";
import { useAppSelector, useAppDispatch } from "../../hooks/useRedux";
import type { AccountI, RecipeI } from "../../utils/type.util";
import { createNewRecipes } from "../../redux/slices/recipes.slice";

export default function BasicInformation() {
  const dispatch = useAppDispatch();
  const { recipe, isAdd, newRecipes } = useAppSelector((state) => state.recipe);
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const myRecipe = recipe?.author === accountNow?.username;
  const [recipeEdit, setRecipeEdit] = useState<RecipeI>(
    recipe ??
      newRecipes ?? {
        id: Math.ceil(Math.random() * 100000),
        coverSrc: "",
        name: "",
        description: "",
        author: accountNow?.username || "",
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
      }
  );

  useEffect(() => {
    if (isAdd) {
      dispatch(createNewRecipes(recipeEdit));
    }
    // eslint-disable-next-line
  }, [recipeEdit]);

  const [editableField, setEditableField] = useState<string | null>(null);

  const handleEdit = (field: string) => {
    setEditableField((prev) => (prev === field ? null : field));
  };

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRecipeEdit((prev) => ({
      ...prev,
      [name]: value,
      author: accountNow?.username || "",
    }));
  };

  return (
    <div className="bg-white shadow-sm rounded-lg p-5 mt-4 w-[100%] h-auto">
      <div>
        <h5 className="text-2xl text-gray-600 font-normal">
          Basic information
        </h5>
        <p className="text-gray-400">
          Check and edit recipe's basic information
        </p>
      </div>

      <section>
        <div className="flex border mt-4 border-gray-300 items-center rounded">
          <label className="flex pl-4 w-[255px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r border-gray-300">
            Name
          </label>
          <input
            onChange={handleInput}
            name="name"
            type="text"
            defaultValue={recipeEdit?.name}
            disabled={!isAdd && editableField !== "name"}
            className="w-[80%] px-2 py-1 focus:outline-none focus:ring-0 h-[50px] disabled:bg-gray-100"
          />
          {!isAdd && myRecipe && (
            <span
              onClick={() => handleEdit("name")}
              className="cursor-pointer hover:bg-[#dbdbdb] px-3 w-auto flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l border-gray-300"
            >
              <EditFilled
                className={`text-[#1AB394]! ${
                  editableField === "name" ? "text-lg" : ""
                }`}
              />
            </span>
          )}
        </div>

        <div className="flex border mt-4 border-gray-300 items-center rounded">
          <label className="flex pl-4 w-[255px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r border-gray-300">
            Description
          </label>
          <input
            onChange={handleInput}
            name="description"
            type="text"
            defaultValue={recipeEdit?.description}
            disabled={!isAdd && editableField !== "description"}
            className="w-[80%] px-2 py-1 focus:outline-none focus:ring-0 h-[50px] disabled:bg-gray-100"
          />
          {!isAdd && myRecipe && (
            <span
              onClick={() => handleEdit("description")}
              className="cursor-pointer hover:bg-[#dbdbdb] px-3 w-auto flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l border-gray-300"
            >
              <EditFilled
                className={`text-[#1AB394]! ${
                  editableField === "description" ? "text-lg" : ""
                }`}
              />
            </span>
          )}
        </div>

        <div className="flex border mt-4 border-gray-300 items-center rounded">
          <label className="flex pl-4 w-[255px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r border-gray-300">
            Total time
          </label>
          <input
            onChange={handleInput}
            name="totalTime"
            type="number"
            defaultValue={recipeEdit?.totalTime}
            disabled={!isAdd && editableField !== "totalTime"}
            className="w-[80%] px-2 py-1 focus:outline-none focus:ring-0 h-[50px] disabled:bg-gray-100"
          />
          {!isAdd && myRecipe && (
            <span
              onClick={() => handleEdit("totalTime")}
              className="cursor-pointer hover:bg-[#dbdbdb] px-3 w-auto flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l border-gray-300"
            >
              <EditFilled
                className={`text-[#1AB394]! ${
                  editableField === "totalTime" ? "text-lg" : ""
                }`}
              />
            </span>
          )}
        </div>

        <div className="flex border mt-4 border-gray-300 items-center rounded">
          <label className="flex pl-4 w-[255px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r border-gray-300">
            Preparation time
          </label>
          <input
            onChange={handleInput}
            name="preparationTime"
            type="number"
            defaultValue={recipeEdit?.preparationTime}
            disabled={!isAdd && editableField !== "preparationTime"}
            className="w-[80%] px-2 py-1 focus:outline-none focus:ring-0 h-[50px] disabled:bg-gray-100"
          />
          {!isAdd && myRecipe && (
            <span
              onClick={() => handleEdit("preparationTime")}
              className="cursor-pointer hover:bg-[#dbdbdb] px-3 w-auto flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l border-gray-300"
            >
              <EditFilled
                className={`text-[#1AB394]! ${
                  editableField === "preparationTime" ? "text-lg" : ""
                }`}
              />
            </span>
          )}
        </div>

        <div className="flex border mt-4 border-gray-300 items-center rounded">
          <label className="flex pl-4 w-[255px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r border-gray-300">
            Final weight
          </label>
          <input
            onChange={handleInput}
            name="finalWeight"
            type="number"
            defaultValue={recipeEdit?.finalWeight}
            disabled={!isAdd && editableField !== "finalWeight"}
            className="w-[80%] px-2 py-1 focus:outline-none focus:ring-0 h-[50px] disabled:bg-gray-100"
          />
          {!isAdd && myRecipe && (
            <span
              onClick={() => handleEdit("finalWeight")}
              className="cursor-pointer hover:bg-[#dbdbdb] px-3 w-auto flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l border-gray-300"
            >
              <EditFilled
                className={`text-[#1AB394]! ${
                  editableField === "finalWeight" ? "text-lg" : ""
                }`}
              />
            </span>
          )}
        </div>

        <div className="flex border mt-4 border-gray-300 items-center rounded">
          <label className="flex pl-4 w-[255px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r border-gray-300">
            Portions
          </label>
          <input
            onChange={handleInput}
            name="portions"
            type="number"
            defaultValue={recipeEdit?.portions}
            disabled={!isAdd && editableField !== "portions"}
            className="w-[80%] px-2 py-1 focus:outline-none focus:ring-0 h-[50px] disabled:bg-gray-100"
          />
          {!isAdd && myRecipe && (
            <span
              onClick={() => handleEdit("portions")}
              className="cursor-pointer hover:bg-[#dbdbdb] px-3 w-auto flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l border-gray-300"
            >
              <EditFilled
                className={`text-[#1AB394]! ${
                  editableField === "portions" ? "text-lg" : ""
                }`}
              />
            </span>
          )}
        </div>
      </section>
    </div>
  );
}
