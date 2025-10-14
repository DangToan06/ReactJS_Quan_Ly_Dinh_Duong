import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { createRecipes } from "../../api/recipe.api";
import { toast } from "react-toastify";

export default function PublishRecipe() {
  const { newRecipes } = useAppSelector((state) => state.recipe);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const handlePublish = () => {
    if (!newRecipes) return;
    console.log(newRecipes);

    if (
      newRecipes.name === "" ||
      newRecipes.description === "" ||
      newRecipes.ingredients.length === 0
    ) {
      toast.error("Add Fail!", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-right",
      });
    } else {
      dispatch(createRecipes(newRecipes));
      navigate("/recipes");
      toast.success("Add success!", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-right",
      });
    }

    // Có thể reset form hoặc chuyển trang tại đây
  };
  return (
    <div className="bg-white shadow-sm rounded-lg p-5 w-[100%] h-auto mt-4">
      <div className="flex justify-between items-center">
        <div>
          <h5 className="text-2xl text-gray-600 font-normal">Publish recipe</h5>
          <p className="text-gray-400">
            Publish your recipe on your website or share it with the Nutrium
            community
          </p>
        </div>
        <button
          onClick={handlePublish}
          className="cursor-pointer hover:bg-[#539789] px-[13px] bg-[#1AB394] text-white rounded-[5px] h-[40px]"
        >
          Publish
        </button>
      </div>
    </div>
  );
}
