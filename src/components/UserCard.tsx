import React from "react";

// Props 연습
type Props = {
  name: string;
  age: number;
  interests: string[];
};

export default function UserCard({ name, age, interests }: Props) {
  return (
    <div>
      <h2>{name}</h2>
    </div>
  );
}
