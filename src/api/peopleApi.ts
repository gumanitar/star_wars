import { get } from "./swApiClient";

export const getPeopleList = async (url?: string): Promise<any> => {
  const endpoint = url || "https://sw-api.starnavi.io/people";
  const response = await get(endpoint);

  return response.data;
};
