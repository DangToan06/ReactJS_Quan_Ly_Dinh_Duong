// import { useEffect } from "react";
// import { getAllAccount } from "../api/account.api";
// import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
// import type { AccountI } from "./type.util";

// export const useAccountNow = (): AccountI | undefined => {
//   const { data: users } = useAppSelector((state) => state.accounts);
//   const dispatch = useAppDispatch();
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     dispatch(getAllAccount());
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const accountNow = users.find((u) => u.id === Number(token));

//   return accountNow;
// };
