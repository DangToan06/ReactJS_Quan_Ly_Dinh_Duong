import { EditFilled, HeartFilled } from "@ant-design/icons";
import { Checkbox, type CheckboxProps } from "antd";
import type { AccountI } from "../../utils/type.util";

export default function FavoriteFood() {
  const accountNow = JSON.parse(
    localStorage.getItem("token") || "null"
  ) as AccountI | null;
  const onChange: CheckboxProps["onChange"] = (e) => {
    console.log(`checked = ${e.target.checked}`);
  };
  return (
    <div className="mb-7 flex justify-between">
      <div className="flex gap-2 border rounded-[5px] px-[13px] py-[8px]">
        <HeartFilled style={{ color: "red" }} />
        <span>Favorites</span>
        <span>{accountNow?.favorites.length}</span>
      </div>
      <div className="text-blue-500 flex gap-2 items-center ">
        <Checkbox onChange={onChange}></Checkbox>
        <EditFilled />
        <span className="font-bold">My recipes</span>
      </div>
    </div>
  );
}
