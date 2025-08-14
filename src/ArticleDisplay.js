import React from 'react';

function ArticleDisplay() {
  const article = {
    title: "Як створити React додаток",
    author: "Шалаєв Олександр",
    text: "React - це JavaScript бібліотека для створення користувацьких інтерфейсів. Вона дозволяє створювати складні UI з простих компонентів. Кожен компонент має свій стан та може оновлюватися незалежно від інших.",
    publishDate: "3 серпеня 2025"
  };

  return (
    <div>
      <h2>завдання 1</h2>
      <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
        <h1>{article.title}</h1>
        <p><strong>Автор:</strong> {article.author}</p>
        <p><strong>Дата видання:</strong> {article.publishDate}</p>
        <div style={{ marginTop: '20px' }}>
          <p>{article.text}</p>
        </div>
      </div>
    </div>
  );
}

export default ArticleDisplay;
