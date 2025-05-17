import { Content } from '../data/sampleData';

export const getFavorites = (): string[] => {
  const favorites = localStorage.getItem('favorites');
  return favorites ? JSON.parse(favorites) : [];
};

export const toggleFavorite = (contentId: string): boolean => {
  const favorites = getFavorites();
  const index = favorites.indexOf(contentId);
  
  if (index === -1) {
    favorites.push(contentId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    return true;
  } else {
    favorites.splice(index, 1);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    return false;
  }
};

export const isFavorite = (contentId: string): boolean => {
  const favorites = getFavorites();
  return favorites.includes(contentId);
};

export const getFavoriteContents = (contents: Content[]): Content[] => {
  const favoriteIds = getFavorites();
  return contents.filter(content => favoriteIds.includes(content.id));
};