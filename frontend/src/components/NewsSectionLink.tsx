import React from "react";
import { Link } from "react-router";

interface NewsSectionLinkProps {
  img: string;
  title: string;
  description: string;
  path: string;
}

const NewsSectionLink = (props: NewsSectionLinkProps) => {
  const { img, title, description, path } = props;

  return (
    <Link to={path} className="flex justify-center items-center gap-x-2.5">
      <picture className="w-21 h-21 block shrink-0">
        <img className="w-full h-full object-cover rounded-sm" src={img} alt={title} />
      </picture>
      <div>
        <p className="mb-1.5 text-main-black text-[14px] leading-3.5 font-medium uppercase transition-colors duration-350 ease-in-out dark:text-white">{title}</p>
        <p className="text-main-black text-xs leading-5.5 font-medium transition-colors duration-350 ease-in-out dark:text-white">{description}</p>
      </div>
    </Link>
  );
};

export default NewsSectionLink;
