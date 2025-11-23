import { useEffect } from 'react';
import { StyleSheet } from 'react-native';

import { PostForm } from '@/components/posts/PostForm';
import { PostList } from '@/components/posts/PostList';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { addPost, fetchPosts } from '@/state/features/posts/postsSlice';

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const { items, status, error, addStatus, addError } = useAppSelector((state) => state.posts);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchPosts());
    }
  }, [dispatch, status]);

  const handleCreatePost = async (title: string, body: string) => {
    await dispatch(addPost({ title, body })).unwrap().catch(() => {
      // El error se maneja a través del estado global addError
    });
  };

  return (
    <ThemedView style={styles.screen}>
      <ThemedView style={styles.header}>
        <ThemedText type="title">MiniBlog de Clases</ThemedText>
        <ThemedText style={styles.subtitle}>
          Comparte resúmenes rápidos y apuntes para tus compañeros.
        </ThemedText>
      </ThemedView>

      <PostForm
        onSubmit={handleCreatePost}
        isSubmitting={addStatus === 'loading'}
        errorMessage={addStatus === 'failed' ? addError ?? 'Error al crear publicación' : null}
      />

      <PostList
        posts={items}
        isLoading={status === 'loading'}
        errorMessage={status === 'failed' ? error ?? 'Error al obtener publicaciones' : null}
        onRefresh={() => dispatch(fetchPosts())}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f1f5f9',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    gap: 8,
  },
  subtitle: {
    color: '#4b5563',
  },
});
