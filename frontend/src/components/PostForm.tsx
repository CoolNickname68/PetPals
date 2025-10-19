import React, { useState } from 'react';
import { PostType } from '../types/Post';
import { api } from '../services/api';

interface PostFormProps {
  onPostCreated: () => void;
}

const PostForm: React.FC<PostFormProps> = ({ onPostCreated }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<PostType>(PostType.QUESTION);
  const [imageUrl, setImageUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await api.createPost({
        title,
        content,
        type,
        imageUrl: imageUrl || undefined
      });
      
      setTitle('');
      setContent('');
      setImageUrl('');
      onPostCreated();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="post-form">
      <h3>Создать новый пост</h3>
      
      <select value={type} onChange={(e) => setType(e.target.value as PostType)}>
        <option value={PostType.QUESTION}>Вопрос</option>
        <option value={PostType.HELP}>Помощь бездомным</option>
        <option value={PostType.ADOPTION}>Пристройство животного</option>
        <option value={PostType.STORY}>История</option>
      </select>

      <input
        type="text"
        placeholder="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Содержание поста..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows={4}
      />

      <input
        type="url"
        placeholder="URL изображения (необязательно)"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />

      <button type="submit">Опубликовать</button>
    </form>
  );
};

export default PostForm;