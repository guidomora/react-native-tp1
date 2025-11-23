import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

import { createPost, fetchPostsFromApi } from '@/services/postsApi';

export type Post = {
  id: number;
  title: string;
  body: string;
  userId?: number;
};

export type CreatePostPayload = Pick<Post, 'title' | 'body'>;

type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

type PostsState = {
  items: Post[];
  status: RequestStatus;
  error: string | null;
  addStatus: RequestStatus;
  addError: string | null;
};

const initialState: PostsState = {
  items: [],
  status: 'idle',
  error: null,
  addStatus: 'idle',
  addError: null,
};

export const fetchPosts = createAsyncThunk('posts/fetchPosts', async () => {
  const posts = await fetchPostsFromApi();
  return posts.sort((firstPost, secondPost) => secondPost.id - firstPost.id);
});

export const addPost = createAsyncThunk('posts/addPost', async (payload: CreatePostPayload) => {
  const createdPost = await createPost(payload);
  return createdPost;
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<Post[]>) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Error al obtener publicaciones';
      })
      .addCase(addPost.pending, (state) => {
        state.addStatus = 'loading';
        state.addError = null;
      })
      .addCase(addPost.fulfilled, (state, action: PayloadAction<Post>) => {
        state.addStatus = 'succeeded';
        state.items.unshift(action.payload);
      })
      .addCase(addPost.rejected, (state, action) => {
        state.addStatus = 'failed';
        state.addError = action.error.message ?? 'Error al crear publicación';
      });
  },
});

export default postsSlice.reducer;
