import type { Game } from './store';

const API_URL = import.meta.env.VITE_API_URL;

export const fetchGames = async (patch?: string | null): Promise<Game[]> => {
  let url = `${API_URL}/games`;

  if (patch) {
    url = `${url}?patch=${patch}`;
  }
  
  const response = await fetch(url);
  return await response.json();
};