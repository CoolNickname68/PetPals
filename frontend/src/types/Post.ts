export enum PostType {
    QUESTION = 'QUESTION',
    HELP = 'HELP',
    ADOPTION = 'ADOPTION',
    STORY = 'STORY'
  }
  
  export interface Post {
    id: number;
    title: string;
    content: string;
    type: PostType;
    imageUrl?: string;
    createdAt: string;
    author: {
      id: number;
      username: string;
      avatar?: string;
    };
    comments: Comment[];
  }
  
  export interface Comment {
    id: number;
    content: string;
    createdAt: string;
    author: {
      id: number;
      username: string;
    };
  }