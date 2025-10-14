import type { FoodI } from "../../utils/type.util";

type PropType = {
  food: FoodI;
};

export default function FoodItem({ food }: PropType) {
  return (
    <div className="border border-gray-300 w-[100%] flex justify-between p-2.5 items-center cursor-pointer hover:bg-[#f0f0f0]">
      <div className="flex flex-col">
        <h4 className="text-[1.2rem]">{food.name}</h4>
        <span className="text-gray-500 text-start">{food.source}</span>
      </div>
      <div>
        <div className="grid grid-cols-5 gap-2 pt-1 border-gray-200">
          <div>
            <p className="text-gray-800">{food.quantity}</p>
            <p className="text-gray-500 text-xs mb-1">by</p>
          </div>
          <div>
            <p className="text-gray-800">{food.macronutrients.energy} kcal</p>
            <p className="text-gray-500 text-xs mb-1">Energy</p>
          </div>
          <div>
            <p className="text-gray-800">{food.macronutrients.fat} g</p>
            <p className="text-gray-500 text-xs mb-1">Fat</p>
          </div>
          <div>
            <p className="text-gray-800">
              {food.macronutrients.carbohydrate} g
            </p>
            <p className="text-gray-500 text-xs mb-1">Carbohydrate</p>
          </div>
          <div>
            <p className="text-gray-800">{food.macronutrients.protein} g</p>
            <p className="text-gray-500 text-xs mb-1">Protein</p>
          </div>
        </div>
      </div>
    </div>
  );
}
