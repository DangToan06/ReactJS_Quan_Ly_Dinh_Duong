import { MenuOutlined, UserOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../hooks/useRedux";
import { toggle } from "../redux/slices/toggleSidebar.slice";
import { Avatar } from "antd";
import type { AccountI } from "../utils/type.util";

export default function Navbar() {
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const dispatch = useAppDispatch();
  // console.log(accountNow);

  return (
    <div className="w-[100%]">
      <div className="flex-1 flex flex-col">
        <div className="bg-white shadow-sm p-4 flex items-center justify-between">
          <div className="flex items-center justify-between w-[100%]">
            <button
              onClick={() => dispatch(toggle())}
              className="p-2 rounded hover:bg-gray-100 text-gray-600"
            >
              <MenuOutlined className="text-xl" />
            </button>
            <div className="ml-4 text-xl font-semibold text-gray-800">
              <span className="font-normal ">{accountNow?.username}</span>{" "}
              <Avatar icon={<UserOutlined />} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
