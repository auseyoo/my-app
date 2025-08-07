import React from "react";
import logo from "./logo.svg";
import "./App.css";
import UserCard from "./components/UserCard";
import LikeButton from "./components/LikeButton";
// import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="App">
      {/* 사용자 카드 */}
      <UserCard
        name="윤미연"
        age={37}
        interests={["리액트", "디자인", "커피"]}
      />

      {/* 좋아요 버튼 */}
      <LikeButton />

      {/* 할 일 리스트 */}
      {/* <TodoList /> */}

      {/* 기본 CRA 템플릿 UI */}
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}
