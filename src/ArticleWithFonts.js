import React, { useState } from 'react';

function ArticleWithFonts() {
  const [fontFamily, setFontFamily] = useState('Arial');
  const [fontColor, setFontColor] = useState('black');
  const [fontSize, setFontSize] = useState(16);

  const article = {
    title: "Основи JavaScript програмування",
    author: "Олександр Шалаєв",
    text: "JavaScript - це динамічна мова програмування, яка використовується для створення інтерактивних веб-сторінок. Вона підтримує об'єктно-орієнтоване програмування та функціональне програмування.",
    publishDate: "3 серпеня 2025"
  };

  return (
    <div>
      <h2>завдання 2</h2>
      <div style={{ marginBottom: '20px' }}>
        <label>Шрифт: </label>
        <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
          <option value="Arial">Arial</option>
          <option value="Times New Roman">Times New Roman</option>
          <option value="Courier New">Courier New</option>
          <option value="Georgia">Georgia</option>
        </select>
        <label> Колір: </label>
        <input 
          type="color" 
          value={fontColor} 
          onChange={(e) => setFontColor(e.target.value)}
        />
        <label> Розмір: </label>
        <input 
          type="range" 
          min="12" 
          max="24" 
          value={fontSize} 
          onChange={(e) => setFontSize(e.target.value)}
        />
        <span>{fontSize}px</span>
      </div>
      <div style={{ 
        border: '1px solid #ccc', 
        padding: '20px', 
        margin: '10px',
        fontFamily: fontFamily,
        color: fontColor,
        fontSize: `${fontSize}px`
      }}>
        <h1 style={{ fontSize: `${fontSize + 8}px` }}>{article.title}</h1>
        <p><strong>Автор:</strong> {article.author}</p>
        <p><strong>Дата видання:</strong> {article.publishDate}</p>
        <div style={{ marginTop: '20px' }}>
          <p>{article.text}</p>
        </div>
      </div>
    </div>
  );
}

export default ArticleWithFonts;
