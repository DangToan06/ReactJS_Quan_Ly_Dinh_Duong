import {
  CaretRightOutlined,
  EditFilled,
  HeartFilled,
  HeartOutlined,
  PlusOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";
import { Select, Upload } from "antd";
import type { GetProp, UploadFile, UploadProps } from "antd";
import ImgCrop from "antd-img-crop";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { createNewRecipes } from "../../redux/slices/recipes.slice";
import type { AccountI } from "../../utils/type.util";
import { getAllCategory } from "../../api/category.api";

type FileType = Parameters<GetProp<UploadProps, "beforeUpload">>[0];

export default function UploadImgRecipe() {
  const { data: categories } = useAppSelector((state) => state.category);
  const { recipe, isAdd, newRecipes } = useAppSelector((state) => state.recipe);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(getAllCategory());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME;
  const UPLOAD_PRESET = import.meta.env.VITE_UPLOAD_PRESET;

  const URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const myRecipe = recipe?.author === accountNow?.username;

  const onChange: UploadProps["onChange"] = async ({
    fileList: newFileList,
  }) => {
    setFileList(newFileList.slice(-1));

    const file = newFileList[0]?.originFileObj;
    if (file && !newFileList[0]?.url && !newFileList[0]?.thumbUrl) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", UPLOAD_PRESET);

      const res = await fetch(URL, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.secure_url) {
        dispatch(
          createNewRecipes({
            ...newRecipes,
            coverSrc: data.secure_url,
          })
        );
        setFileList([
          {
            ...newFileList[0],
            url: data.secure_url,
          },
        ]);
      }
    }
  };

  const onPreview = async (file: UploadFile) => {
    let src = file.url as string;
    if (!src && file.originFileObj) {
      src = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as FileType);
        reader.onload = () => resolve(reader.result as string);
      });
    }

    if (src) {
      const image = new Image();
      image.src = src;
      const imgWindow = window.open(src);
      imgWindow?.document.write(image.outerHTML);
    }
  };

  return (
    <div className="bg-white shadow-sm rounded-lg p-6 max-w-md w-[400px] h-[325px] mt-4">
      <div className="flex items-center justify-between mb-6">
        {myRecipe || isAdd ? (
          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg">
            <EditFilled className="text-blue-500! text-lg" />
            <span className="text-blue-500 font-medium">My recipes</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 px-1 py-2 bg-white border border-gray-200 rounded-lg">
            <UserOutlined className="text-orange-400! text-lg" />
            <span className="text-orange-400! font-normal">
              Community recipes
            </span>
          </div>
        )}

        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg">
          {accountNow?.favorites.find((item) => item === recipe?.id) ? (
            <HeartFilled style={{ color: "red" }} />
          ) : (
            <HeartOutlined className="text-gray-500 text-lg" />
          )}

          <span className="text-gray-700 font-medium">
            {recipe?.likes ? recipe.likes : 0}
          </span>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center h-[150px] border-2 border-dashed border-gray-200 rounded-lg bg-gray-50">
        {recipe ? (
          <img src={recipe.coverSrc} alt="photo" />
        ) : (
          <ImgCrop rotationSlider aspect={1} quality={1}>
            <Upload
              action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
              listType="picture-card"
              fileList={fileList}
              onChange={onChange}
              onPreview={onPreview}
              maxCount={1}
              className="upload-recipe"
            >
              {fileList.length < 1 && (
                <div className="flex items-center gap-2">
                  <EditFilled className="text-sm text-orange-400!" />
                  <span className="text-gray-500 text-sm">Upload image</span>
                </div>
              )}
            </Upload>
          </ImgCrop>
        )}
      </div>

      <div className="mt-6">
        {recipe ? (
          <button className="flex items-center gap-2 px-4 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-orange-400 text-lg">
              <CaretRightOutlined />
            </span>

            <span className="text-gray-600">
              {categories.find((c) => c.id === recipe.category[0])?.name || ""}
            </span>
          </button>
        ) : (
          <button className="flex items-center gap-2 px-4 py-1.5 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            <span className="text-orange-400 text-lg">
              <PlusOutlined className="" />
            </span>
            <Select
              showSearch
              placeholder="New category"
              optionFilterProp="label"
              options={[
                ...categories.map((item) => ({
                  value: item.id,
                  label: item.name,
                })),
              ]}
              className="w-[140px]!"
              onChange={(value) =>
                dispatch(createNewRecipes({ ...newRecipes, category: [value] }))
              }
            />
          </button>
        )}
      </div>

      <style>{`
        .upload-recipe .ant-upload-select {
          width: 150px !important;
          height: 50px !important;
          border-radius: 8px !important;
          border: 2px dashed #e5e7eb !important;
          background: white !important;
        }
        
        .upload-recipe .ant-upload-select:hover {
          border-color: #fb923c !important;
        }

        .upload-recipe .ant-upload-list-picture-card-container {
          width: 200px !important;
          height: 200px !important;
        }

        .ant-upload-list-item-container,
        .ant-upload-select-picture-card {
          width: 230px !important;
          height: 150px !important;
        }

        .upload-recipe .ant-upload-list-item {
          border-radius: 8px !important;
        }

        .custom-select .ant-select-selector,
        .custom-select.ant-select-open .ant-select-selector,
        .custom-select.ant-select-focused .ant-select-selector {
          padding: 6px 12px !important;
          border: none !important;
          border-radius: 0 !important;
          font-size: 0.875rem !important;
          transition: all 0.2s ease;
          background-color: #fff !important;
          height: 38px !important;
          box-shadow: none !important;
          outline: none !important;
        }

        .custom-select.ant-select-focused .ant-select-selector,
        .custom-select.ant-select-open .ant-select-selector {
          border: none !important;
          box-shadow: none !important;
        }

      
        .custom-select .ant-select-selection-item {
          font-size: 0.875rem !important;
        }

        .custom-select .ant-select-dropdown {
          border-radius: 0 !important;
          overflow: hidden;
          border: none !important;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1) !important;
        }

     
      `}</style>
    </div>
  );
}
