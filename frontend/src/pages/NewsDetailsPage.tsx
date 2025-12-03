import React, { useEffect, useState } from "react";
import type { NewsItem as NewsItemType } from "@/utils/types";
import { useDateFormatter } from "@/hooks/useDateFomatter";
import { useParams } from "react-router";
import { searchNewsController } from "@/utils/searchNewsController";
import CalendarIcon from "@/assets/calendar.svg?react";

const NewsDetailsPage = () => {
  const [article, setArticle] = useState<NewsItemType | null>(null);
  const { section_slug, id } = useParams();
  const { month, dayOfMonth, dayOfWeek, year } = useDateFormatter(
    article?.date || ""
  );

  useEffect(() => {
    const getParticularNews = async () => {
      const response = await searchNewsController(id!, section_slug!);
      setArticle(response);
    };

    getParticularNews();
  }, [section_slug, id]);

  return (
    article && (
      <section>
        <div className="max-w-[980px]">
          <picture className="block h-[653px]">
            <img
              className="w-full h-full object-cover"
              src={article.image_url || "/images/no-image.jpg"}
              alt={article.title}
            />
          </picture>
          <div className="mt-6 mb-7.5 py-2.5 border-y border-solid border-main-black flex justify-start items-center gap-x-2.5 transition-colors duration-350 ease-in-out dark:border-white">
            <picture className="w-10.5 h-10.5 block">
              <img
                className="w-full h-full object-cover rounded-full"
                src="/images/author.jpg"
                alt={article.author}
              />
            </picture>
            <div className="">
              <p className="mb-1.5 font-medium text-[18px] leading-3.5 text-main-black transition-colors duration-350 ease-in-out dark:text-white">
                {article.author}
              </p>
              <div className="flex justify-start items-center gap-x-1">
                <picture>
                  <CalendarIcon className="w-5.5 h-5.5 transition-colors duration-350 ease-in-out dark:stroke-white" />
                </picture>
                <p className="font-extralight text-base leading-5.5 -tracking-[0.64px] text-main-black transition-colors duration-350 ease-in-out dark:text-white">
                  {dayOfWeek}, {month} {dayOfMonth}, {year}
                </p>
              </div>
            </div>
          </div>
          <h2 className="mb-7.5 font-medium text-[36px] leading-11 text-main-black transition-colors duration-350 ease-in-out dark:text-white">
            {article.title}
          </h2>
          <p className="pt-6 pb-7.5 border-y border-solid border-main-black font-extralight text-[18px] leading-7 -tracking-[0.72px] text-main-black transition-colors duration-350 ease-in-out dark:border-white dark:text-white">
            {article.content}
          </p>
        </div>
      </section>
    )
  );
};

export default NewsDetailsPage;
