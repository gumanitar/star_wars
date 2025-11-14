import { get } from "./swApiClient";

let filmsCache: any[] | null = null;

export default async function getFilmsList(): Promise<any[]> {
  if (filmsCache) {
    return filmsCache;
  }

  const response = await get("films/");
  const films = response.data?.results ?? [];
  filmsCache = films;

  return films;
}
