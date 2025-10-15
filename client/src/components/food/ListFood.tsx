import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import Feature from "../Feature";
import PaginationPage from "../PaginationPage";
import CreateFoods from "./CreateFoods";
import FoodItem from "./FoodItem";
import { LoadingOutlined } from "@ant-design/icons";
import { Spin } from "antd";
import {
  changeStatusModalFood,
  changeTypeEdit,
  getDetailFood,
} from "../../redux/slices/modalFood.slice";
import { changePage } from "../../redux/slices/food.slice";

export default function ListFood() {
  const {
    data: foods,
    status,
    page,
    limit,
    total,
  } = useAppSelector((state) => state.food);
  const dispatch = useAppDispatch();

  const handleCurrent = (newPage: number) => {
    dispatch(changePage(newPage));
  };

  return (
    <div className="bg-white px-3 rounded-[5px]">
      <div className="p-[15px]">
        <h3 className="text-2xl">Food</h3>
        <p className="text-gray-500">
          Create, check and update foods that you can use on meal plans
        </p>
      </div>
      <Feature />

      <div className="flex flex-col gap-3 ml-2 pb-4">
        {status === "pending" ? (
          <Spin indicator={<LoadingOutlined style={{ fontSize: 48 }} spin />} />
        ) : (
          foods.map((f) => (
            <button
              key={f.id}
              onClick={() => {
                dispatch(changeStatusModalFood());
                dispatch(changeTypeEdit());
                dispatch(getDetailFood(f));
              }}
            >
              <FoodItem food={f} />
            </button>
          ))
        )}
      </div>

      <div className="ml-2 mb-8">
        <CreateFoods />
      </div>

      <div className="pb-3 w-[100%] flex justify-end">
        <PaginationPage
          current={page}
          pageSize={limit}
          length={total}
          handleCurrent={handleCurrent}
        />
      </div>
    </div>
  );
}
