import { useEffect, useState } from "react";

export const useDebounce = (value: string, delay: number) => {
  const [keyword, setKeyword] = useState<string>(value);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setKeyword(value);
    }, delay);

    return () => clearTimeout(timerId);
  }, [delay, value]);

  return keyword;
};
