import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

export default function DashBoard() {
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
          <div>
            <Outlet></Outlet>
          </div>
        </div>
      </div>
    </div>
  );
}
