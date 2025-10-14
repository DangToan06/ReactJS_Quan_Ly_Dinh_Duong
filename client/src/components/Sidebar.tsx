import {
  HomeOutlined,
  AppleOutlined,
  BookOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import icon from "../assets/iconLogo.png";
import { useAppSelector } from "../hooks/useRedux";
import { useLocation, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const isOpen = useAppSelector((state) => state.toggleSidebar.value);

  const navigate = useNavigate();
  const location = useLocation();
  const activeMenu = location.pathname.replace("/", "");

  const menuItems = [
    {
      key: "home",
      icon: <HomeOutlined className="text-xl" />,
      label: "Home",
    },
    {
      key: "foods",
      icon: <AppleOutlined className="text-xl" />,
      label: "Foods",
    },
    {
      key: "recipes",
      icon: <BookOutlined className="text-xl" />,
      label: "Recipes",
    },
  ];

  const handleSignOut = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100 sticky top-0">
      <div
        className={`bg-slate-700 transition-all duration-300 flex flex-col ${
          isOpen ? "w-64" : "w-0 md:w-20"
        } overflow-hidden`}
      >
        <div className="p-4 flex items-center justify-center bg-slate-800">
          <img src={icon} alt="icon" className="w-[44px] h-[44px]" />
          {isOpen && (
            <span className="ml-3 text-2xl font-semibold text-teal-400 whitespace-nowrap">
              nutrium
            </span>
          )}
        </div>

        <nav className="flex-1 py-6">
          {menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                navigate(`/${item.key}`);
              }}
              className={`w-full flex items-center px-6 py-4 transition-colors ${
                activeMenu === item.key
                  ? "bg-teal-600 text-white"
                  : "text-gray-300 hover:bg-slate-600"
              }`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              {isOpen && (
                <span className="ml-4 text-base font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
            </button>
          ))}
        </nav>

        <button
          onClick={handleSignOut}
          className="bg-teal-600 hover:bg-teal-700 text-white flex items-center justify-center px-6 py-4 transition-colors"
        >
          <LogoutOutlined className="text-xl flex-shrink-0" />
          {isOpen && (
            <span className="ml-4 text-base font-medium whitespace-nowrap">
              Sign out
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
