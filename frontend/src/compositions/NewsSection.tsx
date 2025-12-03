import React, { type ReactNode } from "react";
import NewsLinkButton from "@/components/NewsLinkButton";

interface NewsSectionProps {
  children: ReactNode;
  title: string;
  to?: string;
}

const NewsSection = (props: NewsSectionProps) => {
  const { children, title, to } = props;

  return (
    <section className="mb-25">
      <div className="flex justify-between items-center pb-[11px] border-b border-solid border-main-black mb-7.5 transition-colors duration-350 ease-in-out dark:border-white">
        <span className="font-medium text-4xl text-main-black leading-[43px] uppercase transition-colors duration-350 ease-in-out dark:text-white">{title}</span>
        {to && <NewsLinkButton title="View All" to={to} />}
      </div>
      <div className="">{children}</div>
    </section>
  );
};

export default NewsSection;
