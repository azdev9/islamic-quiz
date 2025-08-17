import React, { useState } from "react";
import Quiz from "./components/Quiz";
import Introduction from "./components/Introduction";
import CategorySelection from "./components/CategorySelection";
import './App.css';

const App = () => {
  const [page, setPage] = useState("introduction");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleStart = () => {
    setPage("category");
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setPage("quiz");
  };

  const handleExit = () => {
    setPage("introduction");
    setSelectedCategory(null);
  };

  return (
    <div className="app-container">
      {page === "introduction" && <Introduction onStart={handleStart} />}
      {page === "category" && <CategorySelection onSelectCategory={handleSelectCategory} onExit={handleExit} />}
      {page === "quiz" && <Quiz category={selectedCategory} onExit={handleExit} />}
    </div>
  );
};

export default App;