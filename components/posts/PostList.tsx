import { FlatList, ListRenderItem, RefreshControl, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Post } from '@/state/features/posts/postsSlice';

import { PostCard } from './PostCard';

type PostListProps = {
  posts: Post[];
  isLoading: boolean;
  errorMessage: string | null;
  onRefresh: () => void;
};

export const PostList = ({ posts, isLoading, errorMessage, onRefresh }: PostListProps) => {
  const renderPostCard: ListRenderItem<Post> = ({ item: post }) => <PostCard post={post} />;

  if (errorMessage) {
    return (
      <ThemedView style={styles.centeredContainer}>
        <ThemedText type="subtitle">{errorMessage}</ThemedText>
      </ThemedView>
    );
  }

  if (isLoading) {
    return (
      <ThemedView style={styles.centeredContainer}>
        <ThemedText type="subtitle">Cargando publicaciones…</ThemedText>
      </ThemedView>
    );
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(post) => post.id.toString()}
      renderItem={renderPostCard}
      contentContainerStyle={[styles.listContent, posts.length === 0 && styles.emptyListContent]}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      refreshControl={<RefreshControl refreshing={isLoading} onRefresh={onRefresh} />}
      ListEmptyComponent={() => (
        <ThemedView style={styles.centeredContainer}>
          <ThemedText type="subtitle">No hay publicaciones todavía</ThemedText>
        </ThemedView>
      )}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  separator: {
    height: 12,
  },
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
});
