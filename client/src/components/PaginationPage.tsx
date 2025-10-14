import { Pagination } from "antd";

type PropType = {
  current: number;
  pageSize: number;
  length: number;
  handleCurrent: (page: number) => void;
};

export default function PaginationPage({
  current,
  pageSize,
  length,
  handleCurrent,
}: PropType) {
  return (
    <Pagination
      current={current}
      pageSize={pageSize}
      total={length}
      onChange={(page) => handleCurrent(page)}
    />
  );
}
