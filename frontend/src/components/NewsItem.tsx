import React from "react";
import type { NewsItem as NewsItemType } from "@/utils/types";
import { useDateFormatter } from "@/hooks/useDateFomatter";
import { Link } from "react-router";

interface NewsItemProps {
  item: NewsItemType;
}

const NewsItem = ({ item }: NewsItemProps) => {
  const { title, date, author, image_url, id, section_slug } = item;

  const { year, dayOfMonth, month } = useDateFormatter(date);

  return (
    <Link className="block" to={`/news/${section_slug}/${id}`}>
      <picture className="block h-[260px]">
        <img
          className="w-full h-full object-cover rounded-sm"
          src={image_url === "" ? "/images/no-image.jpg" : image_url}
          alt={title}
        />
      </picture>
      <div className="w-[333px] mt-3.5">
        <p className="font-medium text-[18px] text-main-black leading-7 transition-colors duration-350 ease-in-out dark:text-white">
          {title}
        </p>
        <div className="flex justify-start items-center gap-x-3 mt-2">
          <span className="font-normal text-sm text-main-black leading-3.5 transition-colors duration-350 ease-in-out dark:text-white">
            {author}
          </span>
          <div className="w-3.5 h-px shrink-0 bg-[rgba(32,33,36,50%)] transition-colors duration-350 ease-in-out dark:bg-white"></div>
          <span className="font-normal text-sm text-main-black leading-3.5 transition-colors duration-350 ease-in-out dark:text-white">
            {month.slice(0, 3)} {dayOfMonth}, {year}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default NewsItem;
