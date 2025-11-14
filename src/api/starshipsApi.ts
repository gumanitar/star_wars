import {get} from "./swApiClient";

const starshipCache: Record<number, any> = {};

export default async function getStarshipsList(starshipsId: number[]) {
  const starshipsList = [];

  for (const id of starshipsId) {
    if (starshipCache[id]) {
      starshipsList.push(starshipCache[id]);
      continue;
    }
      const response = await get(`/starships/${id}`);
      starshipCache[id] = response.data;
      starshipsList.push(response.data);
  }

  return starshipsList;
}
