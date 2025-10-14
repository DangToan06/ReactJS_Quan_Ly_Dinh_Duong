import { DatabaseOutlined } from "@ant-design/icons";
import { useAppDispatch } from "../../hooks/useRedux";
import {
  changeStatusModalFood,
  changeTypeAdd,
  createFood,
} from "../../redux/slices/modalFood.slice";

export default function CreateFoods() {
  const dispatch = useAppDispatch();

  return (
    <button
      onClick={() => {
        dispatch(changeStatusModalFood());
        dispatch(changeTypeAdd());
        dispatch(createFood());
      }}
      className="border border-gray-300 w-[100%] flex justify-between px-2.5 py-5 items-center cursor-pointer hover:bg-[#f0f0f0]"
    >
      <div className="flex gap-2">
        <DatabaseOutlined />
        Create food
      </div>
    </button>
  );
}
