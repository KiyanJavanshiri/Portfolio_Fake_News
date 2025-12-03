import React, { useEffect, useState } from "react";
import { useDateFormatter } from "@/hooks/useDateFomatter";
import type { NewsItem as NewsItemType } from "@/utils/types";
import { sendRequest } from "@/utils/sendRequest";
import NewsItem from "@/components/NewsItem";
import NewsSection from "@/compositions/NewsSection";
import NewsSectionLink from "@/components/NewsSectionLink";
import NewsLinkButton from "@/components/NewsLinkButton";

const NEWS_SECTION_PATHS = [
  {
    img: "/images/world_news.jpg",
    title: "world news",
    description: "Economic policies are shaping international markets",
    path: "/news/world-news",
  },
  {
    img: "/images/technology.jpg",
    title: "Technology",
    description: "The latest trends in AI and innovation",
    path: "/news/technology",
  },
  {
    img: "/images/health.jpg",
    title: "Health",
    description: "Analyzing the effects of global health policies",
    path: "/news/health",
  },
  {
    img: "/images/sport.jpg",
    title: "Sports",
    description: "Affect the integrity and future of professional sports",
    path: "/news/sports",
  },
];

const Home = () => {
  const [someNews, setSomeNews] = useState<NewsItemType[]>([]);
  const headNewsFormattedDate = useDateFormatter(new Date(someNews[0]?.date));

  useEffect(() => {
    const getData = async () => {
      const response = await sendRequest("world-news");
      setSomeNews(response);
    };

    getData();
  }, []);

  return (
    <>
      <ul className="flex justify-between items-center gap-x-21">
        {NEWS_SECTION_PATHS.map((section, i) => (
          <li key={i} className="w-full">
            <NewsSectionLink {...section} />
          </li>
        ))}
      </ul>
      <section className="mt-7.5 mb-25">
        <picture className="relative block mb-6 h-[580px]">
          <img
            className="w-full h-full object-cover rounded-sm"
            src={someNews[0]?.image_url}
            alt={someNews[0]?.title}
          />
          <div className="absolute top-5 left-5 p-2.5 bg-white rounded-sm flex justify-center items-center gap-x-[7px]">
            <div className="w-2 h-2 rounded-full bg-main-red shrink-0"></div>
            <span className="text-main-black text-sm font-medium leading-4.5">
              Live Updates
            </span>
          </div>
        </picture>
        <div className="flex justify-between items-center mb-2.5">
          <div className="flex justify-center items-center gap-x-5">
            {someNews[0]?.tags.map((tag, i) => (
              <div
                className="p-2.5 border border-solid border-main-black rounded-lg uppercase font-medium text-[14px] leading-[17px] text-main-black transition-colors duration-350 ease-in-out dark:border-white dark:text-white"
                key={i}
              >
                {tag}
              </div>
            ))}
          </div>
          <div className="flex justify-center items-center gap-x-3">
            <span className="font-normal text-sm text-main-black leading-3.5 transition-colors duration-350 ease-in-out dark:text-white">
              {headNewsFormattedDate?.month?.slice(0, 3)}{" "}
              {headNewsFormattedDate?.dayOfMonth}, {headNewsFormattedDate?.year}
            </span>
            <div className="w-3.5 h-px shrink-0 bg-[rgba(32,33,36,50%)] transition-colors duration-350 ease-in-out dark:bg-white"></div>
            <span className="font-normal text-sm text-main-black leading-3.5 transition-colors duration-350 ease-in-out dark:text-white">
              {someNews[0]?.read_time_min} Minute
            </span>
          </div>
        </div>
        <div className="flex justify-between items-start">
          <p className="text-4xl leading-[49px] text-main-black font-medium max-w-[954px] transition-colors duration-350 ease-in-out dark:text-white">{someNews[0]?.title}</p>
          <NewsLinkButton title="Read Article" to={`${someNews[0]?.section_slug}/${someNews[0]?.id}`}/>
        </div>
      </section>
      <NewsSection title="Latest News" to="world-news">
          <div className="grid grid-cols-3 gap-7.5">
            {someNews?.map((news) => (
              <NewsItem item={news} key={news.id}/>
            ))}
          </div>
      </NewsSection>
    </>
  );
};

export default Home;
