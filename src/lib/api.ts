import type { BlogPost } from '@/types/blog';

const API_BASE_URL = 'http://localhost:3001';

export async function fetchPosts(): Promise<BlogPost[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const posts = await response.json();
    return posts;
  } catch (error) {
    console.error('Error fetching posts:', error);
    // Fallback to empty array or handle error as needed
    return [];
  }
}
