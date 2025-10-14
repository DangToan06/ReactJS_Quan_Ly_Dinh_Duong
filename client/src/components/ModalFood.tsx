import { Button, Modal, Select } from "antd";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { changeStatusModalFood } from "../redux/slices/modalFood.slice";
import type {
  AccountI,
  FoodI,
  Macronutrient,
  Nutrient,
} from "../utils/type.util";
import { useState } from "react";
import { createFood, editFood } from "../api/food.api";
import { toast } from "react-toastify";

const nutrients: Nutrient[] = [
  { name: "cholesterol", unit: "mg" },
  { name: "fiber", unit: "g" },
  { name: "sodium", unit: "mg" },
  { name: "water", unit: "g" },
  { name: "vitaminA", unit: "µg" },
  { name: "vitaminB6", unit: "mg" },
  { name: "vitaminB12", unit: "µg" },
  { name: "vitaminC", unit: "mg" },
  { name: "vitaminD", unit: "µg" },
  { name: "vitaminE", unit: "mg" },
  { name: "vitaminK", unit: "µg" },
  { name: "starch", unit: "g" },
  { name: "lactose", unit: "g" },
  { name: "alcohol", unit: "g" },
  { name: "caffeine", unit: "mg" },
  { name: "sugars", unit: "g" },
  { name: "calcium", unit: "mg" },
  { name: "iron", unit: "mg" },
  { name: "magnesium", unit: "mg" },
  { name: "phosphorus", unit: "mg" },
  { name: "potassium", unit: "mg" },
  { name: "zinc", unit: "mg" },
  { name: "copper", unit: "mg" },
  { name: "fluoride", unit: "µg" },
  { name: "manganese", unit: "mg" },
  { name: "selenium", unit: "µg" },
  { name: "thiamin", unit: "mg" },
  { name: "riboflavin", unit: "mg" },
  { name: "niacin", unit: "mg" },
  { name: "pantothenicAcid", unit: "mg" },
  { name: "folateTotal", unit: "µg" },
  { name: "folicAcid", unit: "µg" },
  { name: "fattyAcidsTrans", unit: "g" },
  { name: "fattyAcidsSaturated", unit: "g" },
  { name: "fattyAcidsMonounsaturated", unit: "g" },
  { name: "fattyAcidsPolyunsaturated", unit: "g" },
  { name: "chloride", unit: "mg" },
];

const macronutrients: Macronutrient[] = [
  { name: "energy", unit: "kcal" },
  { name: "carbohydrate", unit: "g" },
  { name: "fat", unit: "g" },
  { name: "protein", unit: "g" },
];

export default function ModalFood() {
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const [isEdited, setIsEdited] = useState(false);

  const { data: categoryFood } = useAppSelector((state) => state.categoryFood);
  const { food } = useAppSelector((state) => state.modalFood);

  const [foodNow, setFoodNow] = useState<FoodI>(
    food ?? {
      id: Math.ceil(Math.random() * 10000),
      name: "",
      source: accountNow?.username ?? "",
      category: "",
      quantity: "100",
      macronutrients: {
        energy: 0,
        carbohydrate: 0,
        fat: 0,
        protein: 0,
      },
      micronutrients: {
        cholesterol: null,
        fiber: null,
        sodium: null,
        water: null,
        vitaminA: null,
        vitaminB6: null,
        vitaminB12: null,
        vitaminC: null,
        vitaminD: null,
        vitaminE: null,
        vitaminK: null,
        starch: null,
        lactose: null,
        alcohol: null,
        caffeine: null,
        sugars: null,
        calcium: null,
        iron: null,
        magnesium: null,
        phosphorus: null,
        potassium: null,
        zinc: null,
        copper: null,
        fluoride: null,
        manganese: null,
        selenium: null,
        thiamin: null,
        riboflavin: null,
        niacin: null,
        pantothenicAcid: null,
        folateTotal: null,
        folicAcid: null,
        fattyAcidsTrans: null,
        fattyAcidsSaturated: null,
        fattyAcidsMonounsaturated: null,
        fattyAcidsPolyunsaturated: null,
        chloride: null,
      },
    }
  );

  const isModalOpen = useAppSelector((state) => state.modalFood.value);
  const dispatch = useAppDispatch();

  const { typeModal } = useAppSelector((state) => state.modalFood);

  const handleOk = () => {
    if (!foodNow.name.trim()) {
      toast.error("Please enter a valid food name!", {
        autoClose: 2000,
        position: "top-right",
      });
      return;
    }

    if (!foodNow.category.trim()) {
      toast.error("Please select a category!", {
        autoClose: 2000,
        position: "top-right",
      });
      return;
    }

    if (typeModal === "ADD") {
      dispatch(createFood(foodNow));
      toast.success("Add success!", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-right",
      });
    } else if (typeModal === "EDIT") {
      dispatch(editFood({ id: foodNow.id, editFood: foodNow }));
      toast.success("Edit success!", {
        autoClose: 1000,
        closeOnClick: true,
        draggable: true,
        position: "top-right",
      });
    }

    dispatch(changeStatusModalFood());
  };

  const handleCancel = () => {
    dispatch(changeStatusModalFood());
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFoodNow((prev) => ({
      ...prev,
      [name]: value,
    }));
    setIsEdited(true);
  };

  const handleChangeMac = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFoodNow((prev) => ({
      ...prev,
      macronutrients: { ...prev.macronutrients, [name]: value },
    }));
    setIsEdited(true);
  };

  const handleChangeMic = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFoodNow((prev) => ({
      ...prev,
      micronutrients: { ...prev.micronutrients, [name]: value },
    }));
    setIsEdited(true);
  };

  return (
    <div>
      <Modal
        title={[
          <header className="flex flex-col text-center">
            <h1 className="text-3xl font-normal">
              {typeModal === "ADD" ? (
                "Add new food"
              ) : typeModal === "EDIT" ? (
                "Food edit"
              ) : (
                <></>
              )}
            </h1>
            <p>Fill in the fields below with the food information</p>
          </header>,
        ]}
        className="!w-[70%]"
        centered
        styles={{
          body: {
            maxHeight: "75vh",
            overflowY: "auto",
          },
        }}
        closable={true}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        footer={[
          <Button
            key="back"
            color="danger"
            variant="outlined"
            onClick={handleCancel}
          >
            Cancel
          </Button>,
          typeModal === "ADD" ? (
            <Button
              key="submit"
              color="cyan"
              variant="solid"
              onClick={handleOk}
            >
              Save and close
            </Button>
          ) : (
            <Button
              disabled={!isEdited}
              key="submit"
              color="cyan"
              variant="solid"
              onClick={() => {
                handleOk();
                setIsEdited(false);
              }}
            >
              Update and close
            </Button>
          ),
        ]}
      >
        <section>
          <article className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex border border-gray-300 items-center rounded">
              <label className="pl-4 w-[200px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                Name
              </label>
              <input
                name="name"
                onChange={handleChange}
                type="text"
                className="flex-1 px-4 py-2 !border-0 !focus:outline-none focus:ring-0"
                defaultValue={foodNow.name}
              />
            </div>
            <div className="flex border border-gray-300 items-center rounded">
              <label className="pl-4 w-[200px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                Source
              </label>
              <input
                disabled
                type="text"
                value={accountNow?.username}
                readOnly
                className="flex-1 h-[100%] px-4 py-2 bg-gray-100 text-gray-600 focus:outline-none focus:ring-0"
              />
            </div>
            <div className="flex border border-gray-300 items-center rounded">
              <label className="pl-4 w-[200px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                Category
              </label>
              <Select
                defaultValue={foodNow.category}
                placeholder="Select the food group"
                className="flex-1"
                style={{ minWidth: 180 }}
                options={categoryFood.map((item) => ({
                  value: item.name,
                  label: item.name,
                }))}
                onChange={(value) => {
                  setFoodNow((prev) => ({ ...prev, category: value }));
                  setIsEdited(true);
                }}
              />
            </div>
            <div className="flex border border-gray-300 items-center rounded">
              <label className="pl-4 w-[255px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                Quantity
              </label>
              <input
                disabled
                type="number"
                value={100}
                className="w-[40%] px-2 py-1 focus:outline-none focus:ring-0"
              />
              <span className="pl-4 w-[170px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l-1 border-gray-300">
                grams
              </span>
            </div>
          </article>
        </section>

        <div className="border-1 border-gray-300 text-center py-3 my-4 font-medium text-[#1AB394]">
          Nutritional value per 100 g
        </div>

        <section>
          <header className="flex flex-col text-center">
            <h1 className="text-2xl font-light">Macronutrients</h1>
          </header>

          <article className="grid grid-cols-2 gap-4 mt-4">
            {macronutrients.map((item) => (
              <div
                key={item.name}
                className="flex border border-gray-300 items-center rounded"
              >
                <label className="pl-4  w-[255px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                  {item.name}
                </label>
                <input
                  onChange={handleChangeMac}
                  defaultValue={foodNow.macronutrients[item.name]}
                  name={item.name}
                  type="number"
                  className="w-[100%] px-2 py-1 focus:outline-none focus:ring-0"
                />
                <span className="pl-3 w-[70px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l-1 border-gray-300">
                  {item.unit}
                </span>
              </div>
            ))}
          </article>
        </section>

        <section>
          <header className="flex flex-col text-center">
            <h1 className="text-2xl font-light">Micronutrients</h1>
          </header>

          <article className="grid grid-cols-3 gap-4 mt-4">
            {nutrients.map((item) => (
              <div
                key={item.name}
                className="flex border border-gray-300 items-center rounded"
              >
                <label className="flex pl-4 w-[255px] items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-r-1 border-gray-300">
                  {item.name}
                </label>
                <input
                  onChange={handleChangeMic}
                  name={item.name}
                  defaultValue={foodNow.micronutrients[item.name] ?? ""}
                  type="number"
                  className="w-[80%] px-2 py-1 focus:outline-none focus:ring-0"
                />
                <span className="pl-3 w-[60px] flex items-center text-gray-600 bg-[#f0f0f0] h-[50px] border-l-1 border-gray-300">
                  {item.unit}
                </span>
              </div>
            ))}
          </article>
        </section>
      </Modal>
      <style>{`
        .ant-select-selector {
          border: none !important;
          box-shadow: none !important;
        }
        .ant-select-focused .ant-select-selector {
          border: none !important;
          box-shadow: none !important;
        }
            
      `}</style>
    </div>
  );
}
