import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { isNonEmptyText } from '@/utils/validation';

type PostFormProps = {
  onSubmit: (title: string, body: string) => Promise<void>;
  isSubmitting: boolean;
  errorMessage: string | null;
};

export const PostForm = ({ onSubmit, isSubmitting, errorMessage }: PostFormProps) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSubmitting && !errorMessage) {
      setTitle('');
      setBody('');
    }
  }, [isSubmitting, errorMessage]);

  const handlePublish = async () => {
    const titleIsValid = isNonEmptyText(title);
    const bodyIsValid = isNonEmptyText(body);

    if (!titleIsValid || !bodyIsValid) {
      setLocalError('Completa el título y el contenido para publicar');
      return;
    }

    setLocalError(null);
    await onSubmit(title.trim(), body.trim());
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.heading}>
        Crea una nueva publicación
      </ThemedText>
      <View style={styles.fieldGroup}>
        <ThemedText style={styles.label}>Título</ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Ingresa el título"
          value={title}
          onChangeText={setTitle}
        />
      </View>
      <View style={styles.fieldGroup}>
        <ThemedText style={styles.label}>Contenido</ThemedText>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          placeholder="Comparte las ideas principales de la clase"
          value={body}
          onChangeText={setBody}
          multiline
          numberOfLines={4}
        />
      </View>
      {(localError || errorMessage) && (
        <ThemedText style={styles.errorText}>
          {localError ?? errorMessage}
        </ThemedText>
      )}
      <Pressable
        style={[styles.button, isSubmitting && styles.disabledButton]}
        onPress={handlePublish}
        disabled={isSubmitting}>
        <ThemedText style={styles.buttonLabel}>
          {isSubmitting ? 'Publicando…' : 'Publicar'}
        </ThemedText>
      </Pressable>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f6f7fb',
    padding: 16,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e2e2',
  },
  heading: {
    textAlign: 'center',
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d5d5d5',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  multilineInput: {
    textAlignVertical: 'top',
    minHeight: 120,
  },
  errorText: {
    color: '#c1121f',
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonLabel: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});
