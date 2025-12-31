export const getThumbnailUrl = (postId: number): string => {
  // Using Unsplash API for placeholder images
  return `https://picsum.photos/seed/${postId}/400/300`;
};

export const getFallbackImage = (): string => {
  return 'https://via.placeholder.com/400x300?text=News+Image';
};

