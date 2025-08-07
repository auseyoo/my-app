import React from "react";
import { useState } from "react";

// useState 연습
export default function LikeButton() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
