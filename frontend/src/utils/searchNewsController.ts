import { sendRequest } from "./sendRequest";
import type { NewsItem } from "./types";

const sections = [
  "world-news",
  "politics",
  "business",
  "technology",
  "health",
  "sports",
  "culture",
  "podcast",
];

export const searchNewsController = async (
  id: string,
  section: string
): Promise<NewsItem> => {
  const response = await sendRequest(section);
  return response.find((news) => news.id === id)!;
};

export const searchNewsFromInputController = async (
  title: string
): Promise<NewsItem[]> => {
  const foundedNews: NewsItem[] = [];

  const getEachSectionNews = async (section_slug: string) => {
    const response = await sendRequest(section_slug);
    response.forEach((el) => {
      if (el.title.toLowerCase().includes(title.trim().toLowerCase()))
        foundedNews.push(el);
    });
  };

  for (const section of sections) {
    await getEachSectionNews(section);
  }

  return foundedNews;
};
