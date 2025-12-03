import React from "react";
import { Link } from "react-router";
import ArrowRightIcon from "@/assets/arrow-right-circle.svg?react";

const NewsLinkButton = ({ title, to }: { title: string; to: string }) => {
  return (
    <Link
      className="flex justify-center items-center gap-x-[5px]"
      to={`/news/${to}`}
    >
      <span className="text-main-black font-normal text-[14px] leading-4.5 capitalize transition-colors duration-350 ease-in-out dark:text-white">
        {title}
      </span>
      <picture>
        <ArrowRightIcon className="w-5 h-5 transition-colors duration-350 ease-in-out dark:stroke-white" />
      </picture>
    </Link>
  );
};

export default NewsLinkButton;
