import axios from "axios";

const swApiClient = axios.create({
  baseURL: "https://sw-api.starnavi.io",
});

export function get(slug: string) {
  try {
    const response = swApiClient.get(slug);
    return response;
  } catch (error) {
    throw error;
  }
}
