import MainFood from "../components/food/MainFood";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function FoodPage() {
  return (
    <div>
      <div className="flex">
        <div>
          <Sidebar></Sidebar>
        </div>
        <div className="w-[100%]">
          <div className="sticky top-0 z-10">
            <Navbar></Navbar>
          </div>
          <MainFood></MainFood>
        </div>
      </div>
    </div>
  );
}
