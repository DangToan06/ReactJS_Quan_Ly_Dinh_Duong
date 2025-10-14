import ListRecipesDashboard from "./ListRecipesDashboard";

export default function MainDashboard() {
  return (
    <div>
      <div className="bg-[#ffffff] z-9 py-[20px] pl-4 shadow-sm sticky top-[72px]">
        <h1 className="text-3xl">Recipes</h1>
        <p className="text-gray-500">Create, check and update recipes</p>
      </div>
      <div className="bg-gray-200 pt-[15px] pb-6 px-[25px]">
        <ListRecipesDashboard></ListRecipesDashboard>
      </div>
    </div>
  );
}
