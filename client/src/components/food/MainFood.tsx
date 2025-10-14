import ModalFood from "../ModalFood";
import { useAppSelector } from "../../hooks/useRedux";
import ListFood from "./ListFood";
import { ToastContainer } from "react-toastify";

export default function MainFood() {
  const statusModal = useAppSelector((status) => status.modalFood.value);

  return (
    <div>
      <ToastContainer />
      {statusModal === true ? <ModalFood></ModalFood> : <></>}

      <div className="bg-[#ffffff] z-9 py-[20px] pl-4 shadow-sm sticky top-[72px]">
        <h1 className="text-3xl">Food databases</h1>
        <p className="text-gray-500">
          Create, check and update foods that you can use on meal plans
        </p>
      </div>
      <div className="bg-gray-200 pt-[15px] pb-6 px-[25px]">
        <ListFood></ListFood>
      </div>
    </div>
  );
}
