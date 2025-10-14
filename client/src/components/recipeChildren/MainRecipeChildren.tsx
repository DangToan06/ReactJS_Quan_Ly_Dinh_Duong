import PublishRecipe from "./PublishRecipe";
import BasicInformation from "./BasicInformation";
import Ingredients from "./Ingredients";
import CookingMethod from "./CookingMethod";
import GlobalAnalysis from "./GlobalAnalysis";
import Micronutrient from "./Micronutrient";
import UploadImgRecipe from "./UploadImgRecipe";
import MacronutrientsPieChart from "./MacronutrientsPieChart";
import { useAppSelector } from "../../hooks/useRedux";
import { ToastContainer } from "react-toastify";
import type { AccountI } from "../../utils/type.util";

export default function MainRecipeChildren() {
  const { recipe, isAdd } = useAppSelector((state) => state.recipe);
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const myRecipe = recipe?.author === accountNow?.username;

  return (
    <div className="bg-gray-200 pt-[15px] pb-6 px-[25px]">
      <ToastContainer />
      <div className="flex gap-4 w-[100%]">
        <UploadImgRecipe></UploadImgRecipe>
        <div className="flex flex-col gap-4 w-[100%]">
          {myRecipe === true || isAdd === true ? (
            <PublishRecipe></PublishRecipe>
          ) : (
            <></>
          )}

          <BasicInformation></BasicInformation>
        </div>
      </div>

      <div className="w-[100%] bg-[#1AB394] text-white pl-[15px] py-[11px] mt-4 rounded-[5px]">
        <h5 className="font-light text-[1.6rem]">Creation</h5>
        <p className="font-light">
          Create the recipes and choose the ingredients
        </p>
      </div>

      <div className="flex gap-4 w-[100%]">
        <div className="w-[100%]">
          <Ingredients></Ingredients>
          <CookingMethod></CookingMethod>
        </div>
        <div>
          <GlobalAnalysis></GlobalAnalysis>
          <MacronutrientsPieChart></MacronutrientsPieChart>
          <Micronutrient></Micronutrient>
        </div>
      </div>
    </div>
  );
}
