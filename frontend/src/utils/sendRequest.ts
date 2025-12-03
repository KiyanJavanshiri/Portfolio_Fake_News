import type { NewsItem } from "./types.ts";
import { API_URL } from "@/config/api.ts";

export const sendRequest = async (
  section: string
): Promise<NewsItem[]> => {
  try {
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();

    return data.news[section] as NewsItem[];
  } catch (ex) {
    console.error("Fetch error:", ex);
    return [];
  }
};
