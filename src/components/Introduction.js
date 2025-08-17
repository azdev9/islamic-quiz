import React from "react";
import '../styles/styles.css';

const Introduction = ({ onStart }) => (
  <div className="introduction-container">
    <h1>اختبار الثقافة الإسلامية</h1>
    <p>مرحبًا بك في اختبار الثقافة الإسلامية! اختبر معرفتك بالتاريخ الإسلامي، التعاليم، والتقاليد في هذه الرحلة التعليمية الممتعة. سواء كنت مبتدئًا أو ملمًا بالموضوع، يقدم هذا الاختبار طريقة ممتعة للتعلم وتعميق فهمك للإسلام. اضغط ابدأ لاختيار فئة!</p>
    <button className="start-button" onClick={onStart} aria-label="بدء الاختبار">
      ابدأ
    </button>
  </div>
);

export default Introduction;