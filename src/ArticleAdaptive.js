import React, { useState } from 'react';

function ArticleAdaptive() {
  const [imagePosition, setImagePosition] = useState('left');
  const [titlePosition, setTitlePosition] = useState('center');

  const article = {
    title: "сучасні технології веб-розробки",
    author: "Олександр Шевченко",
    text: "Сучасна веб-розробка вимагає знання багатьох технологій та інструментів. React, Angular, Vue.js - це популярні фреймворки, які допомагають створювати якісні веб-додатки. Важливо також розуміти принципи адаптивного дизайну та мобільної оптимізації.",
    publishDate: "3 серпеня 2025",
    imageUrl: "https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Веб-розробка"
  };

  const getTitleStyle = () => {
    switch (titlePosition) {
      case 'left': return { textAlign: 'left' };
      case 'right': return { textAlign: 'right' };
      case 'center': return { textAlign: 'center' };
      default: return { textAlign: 'center' };
    }
  };

  const getLayoutStyle = () => {
    if (imagePosition === 'left') {
      return { display: 'flex', alignItems: 'flex-start', gap: '20px' };
    } else {
      return { display: 'flex', flexDirection: 'row-reverse', alignItems: 'flex-start', gap: '20px' };
    }
  };

  return (
    <div>
      <h2>завдання 4</h2>
      <div style={{ marginBottom: '20px' }}>
        <label>Позиція зображення: </label>
        <select value={imagePosition} onChange={(e) => setImagePosition(e.target.value)}>
          <option value="left">Ліворуч</option>
          <option value="right">Праворуч</option>
        </select>
        <label> Позиція заголовка: </label>
        <select value={titlePosition} onChange={(e) => setTitlePosition(e.target.value)}>
          <option value="left">Ліворуч</option>
          <option value="center">По центру</option>
          <option value="right">Праворуч</option>
        </select>
      </div>
      <div style={{ border: '1px solid #ccc', padding: '20px', margin: '10px' }}>
        <h1 style={getTitleStyle()}>{article.title}</h1>
        <div style={getLayoutStyle()}>
          <div style={{ flex: '1' }}>
            <p><strong>Автор:</strong> {article.author}</p>
            <p><strong>Дата видання:</strong> {article.publishDate}</p>
            <div style={{ marginTop: '20px' }}>
              <p>{article.text}</p>
            </div>
          </div>
          <div style={{ flex: '0 0 auto' }}>
            <img 
              src={article.imageUrl} 
              alt="веб розробка" 
              style={{ 
                maxWidth: '300px', 
                height: 'auto',
                borderRadius: '8px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ArticleAdaptive;
