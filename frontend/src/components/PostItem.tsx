import React from 'react';
import { Post } from '../types/Post';

interface PostItemProps {
  post: Post;
}

const PostItem: React.FC<PostItemProps> = ({ post }) => {
  const getTypeLabel = (type: Post['type']) => {
    const labels = {
      QUESTION: '❓ Вопрос',
      HELP: '🐾 Помощь бездомным',
      ADOPTION: '🏠 Пристройство',
      STORY: '📖 История'
    };
    return labels[type];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ru-RU');
  };

  // Исправление: проверяем наличие comments
  const commentsCount = post.comments ? post.comments.length : 0;

  return (
    <div className="post-item">
      <div className="post-header">
        <div className="post-meta">
          <span className="author">{post.author?.username || 'Неизвестный'}</span>
          <span className="date">{formatDate(post.createdAt)}</span>
          <span className={`post-type type-${post.type.toLowerCase()}`}>
            {getTypeLabel(post.type)}
          </span>
        </div>
      </div>

      <h3>{post.title}</h3>
      
      <div className="post-content">
        {post.content}
      </div>

      {post.imageUrl && (
        <div className="post-image">
          <img src={post.imageUrl} alt={post.title} />
        </div>
      )}

      <div className="post-comments">
        <span>{commentsCount} комментариев</span>
      </div>
    </div>
  );
};

export default PostItem;