import { EditFilled, PlusOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../hooks/useRedux";
import { createNewRecipes } from "../../redux/slices/recipes.slice";
import type { AccountI } from "../../utils/type.util";

export default function CookingMethod() {
  const { recipe, isAdd } = useAppSelector((state) => state.recipe);
  const [methods, setMethods] = useState<string[]>([""]);
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const myRecipe = recipe?.author === accountNow?.username;
  const dispatch = useAppDispatch();
  const { newRecipes } = useAppSelector((state) => state.recipe);

  useEffect(() => {
    if (!recipe) {
      const cookingMethods = methods
        .filter((m) => m.trim() !== "")
        .map((contents) => ({ contents }));
      dispatch(createNewRecipes({ ...newRecipes, cookingMethods }));
    }
    // eslint-disable-next-line
  }, [methods]);

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 w-auto mx-auto mt-8">
      <h3 className="text-2xl font-semibold text-gray-700 mb-2">
        Cooking Method
      </h3>
      <p>Give instructions to prepare this recipe</p>
      <div>
        {recipe
          ? recipe.cookingMethods.map((method, i) => (
              <div
                key={i}
                className="flex border mt-4 border-gray-300 items-center rounded"
              >
                <label className="flex pl-4 w-[50px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                  {i + 1}
                </label>
                <input
                  disabled
                  defaultValue={method.contents}
                  name="name"
                  type="text"
                  className="w-[100%] px-2 py-1 focus:outline-none focus:ring-0"
                  placeholder="Add new cooking method"
                />
                {myRecipe ? (
                  <span className="cursor-pointer hover:bg-[#dbdbdb] px-3 w-auto flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l-1 border-gray-300">
                    <EditFilled className="text-[#1AB394]!" />
                  </span>
                ) : (
                  <></>
                )}
              </div>
            ))
          : methods.map((_, i) => (
              <div
                key={i}
                className="flex border mt-4 border-gray-300 items-center rounded"
              >
                <label className="flex pl-4 w-[50px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                  {i + 1}
                </label>
                <input
                  name="name"
                  type="text"
                  value={methods[i]}
                  onChange={(e) => {
                    const arr = [...methods];
                    arr[i] = e.target.value;
                    setMethods(arr);
                  }}
                  className="w-[100%] px-2 py-1 focus:outline-none focus:ring-0"
                  placeholder="Add new cooking method"
                />
              </div>
            ))}
      </div>
      {myRecipe === true || isAdd === true ? (
        <button
          onClick={() => setMethods([...methods, ""])}
          className="w-[100%] h-10 rounded-[5px] mt-4 bg-[#1AB394] text-[#FFF] cursor-pointer p-0.5 hover:bg-[#6aa398] active:bg-[#1AB394]"
        >
          <PlusOutlined />
        </button>
      ) : (
        <></>
      )}
    </div>
  );
}
