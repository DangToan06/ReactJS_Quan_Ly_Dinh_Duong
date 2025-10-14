import {
  PlusOutlined,
  DeleteFilled,
  UpOutlined,
  DownOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import { Table, Button } from "antd";
import type { ColumnsType } from "antd/es/table";
import Feature from "../Feature";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getAllFoods } from "../../api/food.api";
import { createNewRecipes } from "../../redux/slices/recipes.slice";
import type { AccountI, FoodI } from "../../utils/type.util";
import PaginationPage from "../PaginationPage";
import { motion, AnimatePresence } from "framer-motion";

export default function Ingredients() {
  const { recipe, newRecipes } = useAppSelector((state) => state.recipe);
  const { data: foods } = useAppSelector((state) => state.food);

  const [isOpen, setIsOpen] = useState(true);

  const dispatch = useAppDispatch();

  const [current, setCurrent] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const startIndex = (current - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentData = foods.slice(startIndex, endIndex);

  const [foodAdd, setFoodAdd] = useState<FoodI[]>([]);
  const [totalE, setTotalE] = useState<number>(0);
  const [totalF, setTotalF] = useState<number>(0);
  const [totalC, setTotalC] = useState<number>(0);
  const [totalP, setTotalP] = useState<number>(0);
  // const [totalFi, setTotalFi] = useState<number>(0);

  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const myRecipe = recipe?.author === accountNow?.username;

  const handleCurrent = (page: number) => {
    setCurrent(page);
  };

  const handleDelete = (value: FoodI) => {
    if (foodAdd.length === 0) return;
    setFoodAdd(foodAdd.filter((item) => item.id !== value.id));
  };

  useEffect(() => {
    dispatch(getAllFoods());
    setCurrent(1);
    setPageSize(9);
  }, [dispatch]);

  useEffect(() => {
    const totalEnergy = foodAdd.reduce(
      (sum, item) => sum + item.macronutrients.energy,
      0
    );
    const totalFat = foodAdd.reduce(
      (sum, item) => sum + item.macronutrients.fat,
      0
    );
    const totalCarb = foodAdd.reduce(
      (sum, item) => sum + item.macronutrients.carbohydrate,
      0
    );
    const totalProtein = foodAdd.reduce(
      (sum, item) => sum + item.macronutrients.protein,
      0
    );

    setTotalE(totalEnergy);
    setTotalF(totalFat);
    setTotalC(totalCarb);
    setTotalP(totalProtein);
    // console.log(totalEnergy);

    if (!recipe) {
      dispatch(
        createNewRecipes({
          ...newRecipes,
          ingredients: foodAdd,
          totalEnergy: totalE,
          totalFat: totalF,
          totalCarbohydrate: totalC,
          totalProtein: totalP,
        })
      );
    }
  }, [foodAdd, dispatch, totalC, totalE, totalF, totalP]);

  const columns: ColumnsType<FoodI> = [
    {
      title: "Nutritional information",
      dataIndex: "name",
      key: "name",
      width: "35%",
      render: (name: string, record: FoodI) => (
        <div>
          <div className="font-medium text-gray-800">{name}</div>
          <div className="text-xs text-gray-500 mt-1">{record.category}</div>
          <div className="text-xs text-gray-400">{record.quantity}</div>
        </div>
      ),
    },
    {
      title: "Energy",
      key: "energy",
      align: "center",
      render: (_, record) => (
        <span className="text-gray-700">
          {record.macronutrients.energy} kcal
        </span>
      ),
    },
    {
      title: "Fat",
      key: "fat",
      align: "center",
      render: (_, record) => (
        <span className="text-gray-700">{record.macronutrients.fat} g</span>
      ),
    },
    {
      title: "Carbohydrates",
      key: "carbohydrate",
      align: "center",
      render: (_, record) => (
        <span className="text-gray-700">
          {record.macronutrients.carbohydrate} g
        </span>
      ),
    },
    {
      title: "Protein",
      key: "protein",
      align: "center",
      render: (_, record) => (
        <span className="text-gray-700">{record.macronutrients.protein} g</span>
      ),
    },
    {
      title: "",
      key: "action",
      width: 50,
      render: () => (
        <Button
          type="text"
          icon={<PlusOutlined />}
          className=" active:bg-[#53857b]! py-0! w-[100%]! h-[90px]! rounded-none! text-[#fff]!"
          // onClick={() => handleDelete(record.id)}
        />
      ),
    },
  ];

  // const handleDelete = (key: string) => {
  //   setIngredients(ingredients.filter((item) => item.key !== key));
  // };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 w-[100%] mx-auto mt-8">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Ingredients</h2>
        <p className="text-sm text-gray-500 mt-1">
          Search and add ingredients to the recipe
        </p>
      </div>

      <div className="space-y-3 mb-4 ">
        {recipe ? (
          recipe.ingredients.map((item) => (
            <div className="flex ">
              <div className="flex flex-1 items-center flex-col text-sm text-gray-700  ">
                <span className="p-2 border-1 border-gray-200 w-[100%]">
                  {item.name} {item.quantity}
                </span>
              </div>
              {myRecipe ? (
                <button
                  onClick={() => handleDelete(item)}
                  className="border-1 border-gray-200 px-[10px] bg-[#f0f0f0] hover:bg-gray-50 cursor-pointer"
                >
                  <DeleteFilled />
                </button>
              ) : (
                <></>
              )}
            </div>
          ))
        ) : foodAdd.length === 0 ? (
          <></>
        ) : (
          foodAdd.map((item) => (
            <div className="flex ">
              <div className="flex flex-1 items-center flex-col text-sm text-gray-700  ">
                <span className="p-2 border-1 border-gray-200 w-[100%]">
                  {item.name}
                </span>
              </div>
              <button
                onClick={() => handleDelete(item)}
                className="border-1 border-gray-200 px-[10px] bg-[#f0f0f0] hover:bg-gray-50 cursor-pointer"
              >
                <DeleteFilled className="text-red-500!" />
              </button>
            </div>
          ))
        )}
      </div>

      {recipe ? (
        <></>
      ) : (
        <div className="border border-gray-300 pb-4 rounded-lg overflow-hidden bg-white">
          <div className="flex items-center gap-4 border-b border-gray-300 ">
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="bg-gray-300 w-[40px] h-[40px] flex items-center justify-center rounded-tl-lg hover:bg-gray-400 transition"
            >
              {isOpen ? <UpOutlined /> : <DownOutlined />}
            </button>
            <div>
              <p className="text-gray-700 font-medium">Add new ingredient</p>
            </div>
          </div>

          <AnimatePresence initial={false}>
            {isOpen && (
              <motion.div
                key="content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="overflow-hidden px-4"
              >
                <div className="mt-4">
                  <Feature />

                  <Table
                    columns={columns}
                    dataSource={currentData}
                    pagination={false}
                    className="ingredients-table"
                    onRow={(record) => ({
                      onClick: () => {
                        const exists = foodAdd.some(
                          (item) => item.id === record.id
                        );
                        if (!exists) {
                          setFoodAdd((prev) => [...prev, record]);
                        }
                      },
                    })}
                  />

                  <div className="flex justify-center mt-4">
                    <PaginationPage
                      current={current}
                      pageSize={pageSize}
                      length={foods.length}
                      handleCurrent={handleCurrent}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <style>{`
        .ingredients-table .ant-table-thead > tr > th {
          background: #f9fafb;
          font-weight: 600;
          color: #374151;
          border-bottom: 2px solid #e5e7eb;
        }

        .ingredients-table .ant-table-tbody > tr > td {
          padding: 16px 8px;
        }

        .ingredients-table .ant-table-tbody > tr:hover {
          background: #f9fafb;
        }

        .ant-input-number-handler-wrap {
          display: none;
        }
        
        .ant-table-cell:last-child {
          padding: 0 !important;
        }
      
        .ant-table-row:hover .ant-btn {
          background-color: #1ab394 !important;
          color: #fff !important;
        }

      `}</style>
    </div>
  );
}
