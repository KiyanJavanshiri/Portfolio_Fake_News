import React, { useEffect, useState } from "react";
import { type NewsItem as NewsItemType } from "@/utils/types";
import { sendRequest } from "@/utils/sendRequest";
import { useParams } from "react-router";
import NewsSection from "@/compositions/NewsSection";
import NewsItem from "@/components/NewsItem";

const NewsList = () => {
  const { section_slug } = useParams();
  const [news, setNews] = useState<NewsItemType[]>([]);

  useEffect(() => {
    const getNews = async () => {
      const response = await sendRequest(section_slug!);
      setNews(response);
    };

    getNews();
  }, [section_slug]);

  return (
    <NewsSection title={`${section_slug?.split("-")[0]} news`}>
      <div className="grid grid-cols-3 gap-7.5">
        {news.map((el) => (
          <NewsItem item={el} key={el.id} />
        ))}
      </div>
    </NewsSection>
  );
};

export default NewsList;
