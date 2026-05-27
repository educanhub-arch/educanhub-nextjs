export interface Author {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatarImage: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  readTime: string;
  coverImage: string;
  authorId: string;
  tags: string[];
  featured?: boolean;
}

export interface Topic {
  id: string;
  name: string;
  articleCount: number;
  iconName: string;
  description: string;
  tagValue: string;
}
