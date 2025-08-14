import React from 'react';
import ArticleDisplay from './ArticleDisplay';
import ArticleWithFonts from './ArticleWithFonts';
import ArticleWithBackground from './ArticleWithBackground';
import ArticleAdaptive from './ArticleAdaptive';

function App() {
  return (
    <div>
      <h1>ДЗ стаття</h1>
      
      <ArticleDisplay />
      <ArticleWithFonts />
      <ArticleWithBackground />
      <ArticleAdaptive />
    </div>
  );
}

export default App;
