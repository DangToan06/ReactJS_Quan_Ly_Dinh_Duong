import { useEffect, useRef, useState } from "react";
import { useAppSelector } from "../../hooks/useRedux";

interface NutrientCircle {
  label: string;
  value: number;
  color: string;
}

export default function GlobalAnalysis() {
  const { recipe, newRecipes } = useAppSelector((state) => state.recipe);

  const [energy, setEnergy] = useState(0);
  const [nutrients, setNutrients] = useState<NutrientCircle[]>([]);

  useEffect(() => {
    if (!newRecipes) return;
    setEnergy(recipe?.totalEnergy || newRecipes.totalEnergy);
    setNutrients([
      {
        label: "Fat",
        value: recipe?.totalFat || newRecipes.totalFat,
        color: "#E91E63",
      },
      {
        label: "Carbohydrate",
        value: recipe?.totalCarbohydrate || newRecipes.totalCarbohydrate,
        color: "#F59E42",
      },
      {
        label: "Protein",
        value: recipe?.totalProtein || newRecipes.totalProtein,
        color: "#26A69A",
      },
      {
        label: "Fiber",
        value: (recipe?.ingredients ?? newRecipes.ingredients).reduce(
          (sum, item) => sum + (item.micronutrients.fiber || 0),
          0
        ),
        color: "#7986CB",
      },
    ]);
  }, [newRecipes, recipe]);

  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([]);

  // Vẽ vòng tròn dinh dưỡng
  useEffect(() => {
    const radius = 40;
    // const circumference = 2 * Math.PI * radius;

    nutrients.forEach((nutrient, i) => {
      const canvas = canvasRefs.current[i];
      if (!canvas) return;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Vòng tròn nền
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = "#f3f4f6";
      ctx.lineWidth = 8;
      ctx.stroke();

      // Phần dinh dưỡng (25% ví dụ)
      const percent = 1; // 75% đầy (có thể thay đổi theo giá trị)
      const endAngle = -Math.PI / 2 + 2 * Math.PI * percent;

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, -Math.PI / 2, endAngle);
      ctx.strokeStyle = nutrient.color;
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      ctx.stroke();
    });
  }, [nutrients]);

  return (
    <div className="bg-white rounded-lg shadow-sm py-8 px-4 w-[510px] mx-auto mt-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Global analysis per portion
        </h2>
        <p className="text-sm text-gray-400">
          Energy, macronutrients and fiber distribution
        </p>
      </div>

      {/* Energy */}
      <div className="mb-10 flex items-baseline justify-between">
        <span className="text-gray-600 text-base">Energy</span>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-light text-gray-700">
            {energy.toFixed(0)}
          </span>
          <span className="text-gray-400 text-sm">kcal</span>
        </div>
      </div>

      {/* Nutrient Circles (canvas) */}
      <div className="flex items-center justify-between">
        {nutrients.map((nutrient, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="relative mb-3">
              <canvas
                ref={(el) => {
                  canvasRefs.current[index] = el;
                }}
                width={120}
                height={120}
                className="transform -rotate-90"
              />
              <div className="absolute inset-0 flex items-center justify-center rotate-0">
                <span className="text-2xl font-light text-gray-700">
                  {nutrient.value.toFixed(0)}g
                </span>
              </div>
            </div>
            <span className="text-sm text-gray-500">{nutrient.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
