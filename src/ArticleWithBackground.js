import React, { useState } from 'react';

function ArticleWithBackground() {
  const [titleBg, setTitleBg] = useState('lightblue');
  const [authorBg, setAuthorBg] = useState('lightgreen');
  const [textBg, setTextBg] = useState('lightyellow');
  const [imageUrl, setImageUrl] = useState('');

  const article = {
    title: "Веб-розробка з React",
    author: "Олександр Шалаєв",
    text: "React дозволяє розробникам створювати великі веб-додатки, які можуть змінювати дані без перезавантаження сторінки. Основна мета React - бути швидким, масштабованим та простим.",
    publishDate: "3 серпеня 2025"
  };
  return (
    <div>
      <h2>завдання 3</h2>
      <div style={{ marginBottom: '20px' }}>
        <label>Фон заголовка: </label>
        <input 
          type="color" 
          value={titleBg} 
          onChange={(e) => setTitleBg(e.target.value)}
        />
        <label> Фон автора: </label>
        <input 
          type="color" 
          value={authorBg} 
          onChange={(e) => setAuthorBg(e.target.value)}
        />
        <label> Фон тексту: </label>
        <input 
          type="color" 
          value={textBg} 
          onChange={(e) => setTextBg(e.target.value)}
        />
        <br />
        <label>URL зображення: </label>
        <input 
          type="text" 
          value={imageUrl} 
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="додайте картинкк"
          style={{ width: '300px' }}
        />
      </div>
      <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
        <h1 style={{ backgroundColor: titleBg, padding: '10px', margin: '0 0 20px 0' }}>
          {article.title}
        </h1>
        <p style={{ backgroundColor: authorBg, padding: '10px', margin: '10px 0' }}>
          <strong>Автор:</strong> {article.author}
        </p>
        <p style={{ backgroundColor: authorBg, padding: '10px', margin: '10px 0' }}>
          <strong>Дата видання:</strong> {article.publishDate}
        </p>
        {imageUrl && (
          <div style={{ textAlign: 'center', margin: '20px 0' }}>
            <img src={imageUrl} alt="Стаття" style={{ maxWidth: '100%', height: 'auto' }} />
          </div>
        )}
        <div style={{ backgroundColor: textBg, padding: '15px', marginTop: '20px' }}>
          <p>{article.text}</p>
        </div>
      </div>
    </div>
  );
}

export default ArticleWithBackground;


