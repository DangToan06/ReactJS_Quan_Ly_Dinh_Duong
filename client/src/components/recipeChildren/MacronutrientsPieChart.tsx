import { useEffect, useRef, useState } from "react";
import { useAppSelector } from "../../hooks/useRedux";

interface MacronutrientData {
  name: string;
  value: number;
  color: string;
}

export default function MacronutrientsPieChart() {
  const { recipe, newRecipes } = useAppSelector((state) => state.recipe);

  const [data, setData] = useState<MacronutrientData[]>([]);

  useEffect(() => {
    if (!newRecipes) return;

    setData([
      {
        name: "Fat",
        value: recipe?.totalFat ?? newRecipes.totalFat,
        color: "#EC4899",
      },
      {
        name: "Carbohydrate",
        value: recipe?.totalCarbohydrate ?? newRecipes.totalCarbohydrate,
        color: "#F59E42",
      },
      {
        name: "Protein",
        value: recipe?.totalProtein ?? newRecipes.totalProtein,
        color: "#14B8A6",
      },
    ]);
  }, [newRecipes, recipe]);

  useEffect(() => {}, []);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [animatedAngle, setAnimatedAngle] = useState(0);

  useEffect(() => {
    let start: number | null = null;
    let animationFrame: number;

    setAnimatedAngle(0);

    function animatePieChart(timestamp: number) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / 1000, 1); // 1s animation
      setAnimatedAngle(progress * 2 * Math.PI);
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animatePieChart);
      }
    }

    animationFrame = requestAnimationFrame(animatePieChart);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [data, newRecipes]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 120;

    ctx.clearRect(0, 0, width, height);

    const total = data.reduce((sum, d) => sum + d.value, 0);
    let startAngle = -Math.PI / 2;
    let drawnAngle = 0;

    data.forEach((d) => {
      const sliceAngle = (d.value / total) * 2 * Math.PI;
      if (drawnAngle + sliceAngle > animatedAngle) {
        // Chỉ vẽ phần còn lại đến animatedAngle
        const partialAngle = Math.max(animatedAngle - drawnAngle, 0);
        if (partialAngle > 0) {
          ctx.beginPath();
          ctx.moveTo(centerX, centerY);
          ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            startAngle + partialAngle
          );
          ctx.closePath();
          ctx.fillStyle = d.color;
          ctx.fill();
        }
        return;
      }
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
      ctx.closePath();
      ctx.fillStyle = d.color;
      ctx.fill();

      // Label
      const midAngle = startAngle + sliceAngle / 2;
      const labelRadius = radius * 0.6;
      const labelX = centerX + labelRadius * Math.cos(midAngle);
      const labelY = centerY + labelRadius * Math.sin(midAngle);

      ctx.fillStyle = "#fff";
      ctx.font = "bold 16px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(`${d.value.toFixed(1)}%`, labelX, labelY);

      startAngle += sliceAngle;
      drawnAngle += sliceAngle;
    });
  }, [data, animatedAngle]);

  return (
    <div className="bg-white rounded-lg shadow-sm p-8 w-[500px] mx-auto mt-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-700 mb-1">
          Macronutrients per portion
        </h2>
        <p className="text-sm text-gray-400">
          Macronutrients distribution of the recipe
        </p>
      </div>

      {/* Canvas Pie Chart */}
      <div className="relative flex justify-center mb-6">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="max-w-full"
        />
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6">
        {data.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: entry.color }}
            ></div>
            <span className="text-sm text-gray-600">{entry.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
