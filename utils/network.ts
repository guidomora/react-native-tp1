export const parseJsonResponse = async <T>(response: Response, fallbackMessage: string): Promise<T> => {
  if (!response.ok) {
    throw new Error(fallbackMessage);
  }

  const data = (await response.json()) as T;
  return data;
};
