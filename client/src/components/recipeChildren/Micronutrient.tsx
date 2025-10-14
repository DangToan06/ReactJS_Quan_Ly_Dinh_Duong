import { useMemo } from "react";
import { useAppSelector } from "../../hooks/useRedux";

interface Micronutrient {
  name: string;
  value: number;
  unit: string;
}

export default function Micronutrient() {
  const { recipe, newRecipes } = useAppSelector((state) => state.recipe);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const ingredients = recipe?.ingredients?.length
    ? recipe.ingredients
    : newRecipes?.ingredients || [];

  // Tính toán dữ liệu vi chất động bằng useMemo
  const micronutrients: Micronutrient[] = useMemo(
    () => [
      {
        name: "Sodium",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.sodium ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Vitamin A",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.vitaminA ?? 0), 0)
            .toFixed(0)
        ),
        unit: "ug",
      },
      {
        name: "Vitamin B-6",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.vitaminB6 ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Vitamin B-12",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.vitaminB12 ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "ug",
      },
      {
        name: "Vitamin C",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.vitaminC ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Vitamin D (D2 + D3)",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.vitaminD ?? 0), 0)
            .toFixed(0)
        ),
        unit: "ug",
      },
      {
        name: "Vitamin E",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.vitaminE ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Vitamin K",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.vitaminK ?? 0), 0)
            .toFixed(0)
        ),
        unit: "ug",
      },
      {
        name: "Sugars",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.sugars ?? 0), 0)
            .toFixed(0)
        ),
        unit: "g",
      },
      {
        name: "Calcium",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.calcium ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Iron",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.iron ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Magnesium",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.magnesium ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Phosphorus",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.phosphorus ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Potassium",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.potassium ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Zinc",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.zinc ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Copper",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.copper ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Fluoride",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.fluoride ?? 0), 0)
            .toFixed(0)
        ),
        unit: "ug",
      },
      {
        name: "Manganese",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.manganese ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Selenium",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.selenium ?? 0), 0)
            .toFixed(0)
        ),
        unit: "ug",
      },
      {
        name: "Thiamin",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.thiamin ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Riboflavin",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.riboflavin ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Niacin",
        value: Number(
          ingredients
            .reduce((sum, item) => sum + (item.micronutrients.niacin ?? 0), 0)
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Pantothenic acid",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.pantothenicAcid ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "mg",
      },
      {
        name: "Folate, total",
        value: Number(
          ingredients
            .reduce(
              (sum, item) => sum + (item.micronutrients.folateTotal ?? 0),
              0
            )
            .toFixed(0)
        ),
        unit: "ug",
      },
    ],
    [ingredients]
  );

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 w-auto mx-auto mt-8">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-1">
          Micronutrients per portion
        </h2>
        <p className="text-sm text-gray-400">
          Micronutrients distribution of the recipe
        </p>
      </div>
      <div className="space-y-3 overflow-y-scroll max-h-[835px] ">
        {micronutrients.map((nutrient, index) => (
          <div
            key={index}
            className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
          >
            <span className="text-sm text-gray-600">{nutrient.name}</span>
            <span className="text-sm text-gray-800 font-medium">
              {nutrient.value} {nutrient.unit}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
