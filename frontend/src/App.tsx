import React, { useState } from 'react';
import PostList from './components/PostList';
import PostForm from './components/PostForm';
import './App.css';

const App: React.FC = () => {
  const [refreshPosts, setRefreshPosts] = useState(0);

  const handlePostCreated = () => {
    setRefreshPosts(prev => prev + 1);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🐾 PetSupport Community</h1>
        <p>Сообщество помощи домашним и бездомным животным</p>
      </header>

      <main className="app-main">
        <div className="container">
          <PostForm onPostCreated={handlePostCreated} />
          <PostList key={refreshPosts} />
        </div>
      </main>
    </div>
  );
};

export default App;