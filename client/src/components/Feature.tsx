import { SearchOutlined } from "@ant-design/icons";
import { Select } from "antd";
import { useEffect, useState } from "react";
import { FaSortAmountDownAlt, FaSortAmountUp } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import { recipesFeature } from "../api/recipe.api";
import { useDebounce } from "../hooks/useDebounce";
import { foodFeature } from "../api/food.api";
import { getAllCategoryFood } from "../api/categoryFood.api";

export default function Feature() {
  const { data: categoryFood } = useAppSelector((state) => state.categoryFood);
  const { limit, page } = useAppSelector((state) => state.food);
  useEffect(() => {
    if (categoryFood.length === 0) {
      dispatch(getAllCategoryFood());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const local = window.location.href;

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const { data: categories } = useAppSelector((state) => state.category);
  const dispatch = useAppDispatch();

  const [sortField, setSortField] = useState("All");
  const [order, setOrder] = useState<"asc" | "desc">("asc");

  const toggleSort = () => {
    if (order === "asc") setOrder("desc");
    if (order === "desc") setOrder("asc");
  };

  const debounceSearch = useDebounce(search, 500);
  useEffect(() => {
    if (category !== "All" || sortField !== "All") {
      if (
        local === "http://localhost:5173/foods" ||
        local === "http://localhost:5173/recipes/recipesAdd"
      ) {
        dispatch(
          foodFeature({
            category,
            debounceSearch,
            sortField,
            order,
            limit,
            page,
          })
        );
      } else if (
        local === "http://localhost:5173/recipes" ||
        local === "http://localhost:5173/home"
      ) {
        dispatch(
          recipesFeature({ category, debounceSearch, sortField, order })
        );
      }
    }
  }, [
    dispatch,
    debounceSearch,
    category,
    sortField,
    order,
    limit,
    page,
    local,
  ]);

  return (
    <div className="bg-white p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search food"
            className="w-full pl-10 pr-4 py-2 border border-gray-300  focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex">
          <button
            onClick={toggleSort}
            className="border border-gray-300 px-3 py-2 cursor-pointer"
          >
            {order === "asc" ? <FaSortAmountDownAlt /> : <FaSortAmountUp />}
          </button>

          <Select
            placeholder="Sort by nutrient"
            onChange={(value) => setSortField(value)}
            options={[
              { value: "Energy", label: "Energy" },
              { value: "Fat", label: "Fat" },
              { value: "Carbohydrate", label: "Carbohydrate" },
              { value: "Protein", label: "Protein" },
            ]}
            className="custom-select w-[200px]"
          />
        </div>

        {local === "http://localhost:5173/foods" ||
        local === "http://localhost:5173/recipes/recipesAdd" ? (
          <Select
            showSearch
            placeholder="Category"
            optionFilterProp="label"
            onChange={(value) => setCategory(value)}
            options={[
              { value: "All", label: "All" },
              ...categoryFood.map((item) => ({
                value: item.name,
                label: item.name,
              })),
            ]}
            className="custom-select w-[140px]"
          />
        ) : (
          <Select
            showSearch
            placeholder="Category"
            optionFilterProp="label"
            onChange={(value) => setCategory(value)}
            options={[
              { value: "All", label: "All" },
              ...categories.map((item) => ({
                value: item.id,
                label: item.name,
              })),
            ]}
            className="custom-select w-[140px]"
          />
        )}
      </div>
      <style>{`
        .custom-select .ant-select-selector,
        .custom-select.ant-select-open .ant-select-selector,
        .custom-select.ant-select-focused .ant-select-selector {
          padding: 6px 12px !important;
          border: 1px solid #d1d5db !important;
          border-radius: 0 !important;
          font-size: 0.875rem !important;
          transition: all 0.2s ease;
          background-color: #fff !important;
          height: 38px !important;
        }

        .custom-select.ant-select-focused .ant-select-selector {
          border-color: #14b8a6 !important;
          box-shadow: 0 0 0 2px rgba(20, 184, 166, 0.2) !important;
        }

        .custom-select .ant-select-selection-item {
          font-size: 0.875rem !important;
        }

        /* Nếu dropdown cũng muốn vuông góc */
        .custom-select .ant-select-dropdown {
          border-radius: 0 !important;
          overflow: hidden;
        }
            
      `}</style>
    </div>
  );
}
