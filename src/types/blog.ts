export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  slug: string;
  publishedAt: string;
  featured?: boolean;
}
