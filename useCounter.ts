import React, { useState } from 'react';
type counterType = {
  count: number;
  increment: () => void;
  decrement: () => void;
};
export default function useCounter(initalNumber: number): counterType {
  const [count, setCount] = useState<number>(initalNumber);

  const increment = () => {
    setCount((prev) => prev + 1);
  };
  const decrement = () => {
    setCount((prev) => prev - 1);
  };
  return {
    count,
    increment,
    decrement,
  };
}