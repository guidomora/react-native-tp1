import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Post } from '@/state/features/posts/postsSlice';

type PostCardProps = {
  post: Post;
};

export const PostCard = ({ post }: PostCardProps) => {
  return (
    <View style={styles.card}>
      <ThemedText type="subtitle" style={styles.title}>
        {post.title}
      </ThemedText>
      <ThemedText>{post.body}</ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  title: {
    textTransform: 'capitalize',
  },
});
