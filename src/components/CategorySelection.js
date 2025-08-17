import React from "react";
import '../styles/styles.css';

const CategorySelection = ({ onSelectCategory, onExit }) => {
  const categories = [
    { id: "pillars", name: "أركان الإسلام" },
    { id: "quranSunnah", name: "القرآن والسنة" },
    { id: "history", name: "التاريخ الإسلامي" },
    { id: "practices", name: "الممارسات اليومية" }
  ];

  return (
    <>
      <div className="exit-button-container">
        <button onClick={onExit} className="exit-button" aria-label="الخروج إلى الصفحة الرئيسية">
          خروج
        </button>
      </div>
      <div className="category-selection-container">
        <h1>اختر فئة الاختبار</h1>
        <div className="category-grid">
          {categories.map((category) => (
            <button
              key={category.id}
              className="category-square"
              onClick={() => onSelectCategory(category.id)}
              aria-label={`اختر فئة ${category.name}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default CategorySelection;