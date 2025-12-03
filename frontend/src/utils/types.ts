export interface NewsItem {
  id: string;
  section: string;
  section_slug: string;
  title: string;
  author: string;
  date: string;
  read_time_min: number;
  tags: string[];
  image_url: string;
  featured: boolean;
  excerpt: string;
  content: string;
  comments_count: number;
  slug: string;
}
