import { CreatePostPayload, Post } from '@/state/features/posts/postsSlice';
import { parseJsonResponse } from '@/utils/network';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchPostsFromApi = async (): Promise<Post[]> => {
  const response = await fetch(`${API_BASE_URL}/posts?_limit=10`);
  return parseJsonResponse<Post[]>(response, 'Error al obtener publicaciones');
};

export const createPost = async (payload: CreatePostPayload): Promise<Post> => {
  const response = await fetch(`${API_BASE_URL}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const createdPost = await parseJsonResponse<Post>(response, 'Error al crear publicación');
  return {
    ...createdPost,
    id: Date.now(),
  };
};
