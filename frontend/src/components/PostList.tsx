import React, { useState, useEffect } from 'react';
import { Post, PostType } from '../types/Post';
import { api } from '../services/api';
import PostItem from './PostItem';

const PostList: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedType, setSelectedType] = useState<PostType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadPosts();
  }, [selectedType]);

  const loadPosts = async () => {
    try {
      const data = selectedType === 'ALL' 
        ? await api.getPosts()
        : await api.getPostsByType(selectedType);
      setPosts(data);
    } catch (error) {
      console.error('Error loading posts:', error);
    }
  };

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const results = await api.searchPosts(searchQuery);
      setPosts(results);
    } else {
      loadPosts();
    }
  };

  return (
    <div className="post-list">
      <div className="filters">
        <select 
          value={selectedType} 
          onChange={(e) => setSelectedType(e.target.value as PostType | 'ALL')}
        >
          <option value="ALL">Все посты</option>
          <option value={PostType.QUESTION}>Вопросы</option>
          <option value={PostType.HELP}>Помощь бездомным</option>
          <option value={PostType.ADOPTION}>Пристройство</option>
          <option value={PostType.STORY}>Истории</option>
        </select>

        <div className="search">
          <input
            type="text"
            placeholder="Поиск постов..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>Найти</button>
        </div>
      </div>

      {posts.map(post => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
};

export default PostList;