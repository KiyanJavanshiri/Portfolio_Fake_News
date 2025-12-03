import React, { useState, useRef, type FormEvent, useEffect } from "react";
import type { NewsItem } from "@/utils/types";
import { Link, NavLink, useLocation } from "react-router";
import { useDateFormatter } from "@/hooks/useDateFomatter";
import { searchNewsFromInputController } from "@/utils/searchNewsController";
import Button from "@/components/Button";
import ArrowRightIcon from "@/assets/arrow-right.svg?react";
import WorldIcon from "@/assets/world.svg?react";
import MainLogoIcon from "@/assets/main-logo.svg?react";
import SearchIcon from "@/assets/search.svg?react";
import SunIcon from "@/assets/sun.svg?react";
import MoonIcon from "@/assets/moon.svg?react";
import ExitIcon from "@/assets/exit.svg?react";
import FileIcon from "@/assets/file-text.svg?react";

const PATHS = [
  {
    title: "World News",
    path: "/news/world-news",
  },
  {
    title: "Politics",
    path: "/news/politics",
  },
  {
    title: "Business",
    path: "/news/business",
  },
  {
    title: "Technology",
    path: "/news/technology",
  },
  {
    title: "Health",
    path: "/news/health",
  },
  {
    title: "Sports",
    path: "/news/sports",
  },
  {
    title: "Culture",
    path: "/news/culture",
  },
  {
    title: "Podcast",
    path: "/news/podcast",
  },
];

const Header = () => {
  const location = useLocation();
  const formattedDate = useDateFormatter(new Date());
  const [isDark, setIsDark] = useState(false);
  const [isInputHidden, setIsInputHidden] = useState(true);
  const [foundedNews, setFoundedNews] = useState<NewsItem[]>([]);
  const [foundedNewsModal, setFoundedNewsModal] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChangeMode = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  const handleInputHidden = () => {
    setIsInputHidden(!isInputHidden);
  };

  const getSearchedNews = async (value: string) => {
    const response = await searchNewsFromInputController(value);
    setFoundedNews(response);
    setFoundedNewsModal(true);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isInputHidden) {
      handleInputHidden();
      return;
    }

    if (inputRef.current!.value === "") {
      return;
    }

    getSearchedNews(inputRef.current!.value);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFoundedNewsModal(false);
  }, [location])

  return (
    <header className="pt-5">
      <div className="flex flex-col items-center gap-y-6">
        <div className="flex justify-between items-center py-[11px] border-y border-solid border-main-black w-full transition-colors duration-350 ease-in-out dark:border-white">
          <div className="flex justify-center items-center gap-x-1">
            <picture>
              <WorldIcon className="dark:stroke-white" />
            </picture>
            <p className="font-medium text-[14px] text-main-black leading-3.5 transition-colors duration-350 ease-in-out dark:text-white">
              {formattedDate.dayOfWeek}, {formattedDate.month}{" "}
              {formattedDate.dayOfMonth}, {formattedDate.year}
            </p>
          </div>
          <div className="flex justify-center items-center gap-x-3">
            <Button className="flex justify-center items-center gap-x-3">
              <span className="text-[14px] font-medium text-main-black leading-5.5 tracking-3.5 transition-colors duration-350 ease-in-out dark:text-white">
                The Menu
              </span>
              <picture>
                <ArrowRightIcon className="transition-colors duration-350 ease-in-out dark:stroke-white" />
              </picture>
            </Button>
            <form
              className={`inline-flex relative ${
                !isInputHidden ? "items-center gap-x-2" : ""
              }`}
              onSubmit={handleSubmit}
            >
              <div
                className={`relative flex items-center overflow-hidden transition-all duration-300 ease-in-out ${
                  !isInputHidden ? "w-52 opacity-100" : "w-0 opacity-0"
                }`}
              >
                <input
                  className={`flex-1 pl-2 pr-6.5 py-1 border border-solid border-main-black rounded-sm text-[14px] text-main-black placeholder:text-gray-400 focus:outline-none transition-all duration-300 ease-in-out dark:border-white dark:text-white`}
                  type="text"
                  maxLength={50}
                  ref={inputRef}
                  placeholder="Enter news title..."
                />
                <Button
                  className="absolute right-1 top-1/2 -translate-y-1/2 p-1"
                  onClick={() => {
                    handleInputHidden();
                    inputRef.current!.value = "";
                    setFoundedNewsModal(false);
                  }}
                >
                  <picture>
                    <ExitIcon className="w-4 h-4 stroke-gray-600" />
                  </picture>
                </Button>
              </div>
              <Button
                type="submit"
                className={`transition-all duration-200 py-1.5 px-1.5 ${
                  !isInputHidden
                    ? "rounded-full bg-main-black stroke-white"
                    : ""
                }`}
              >
                <picture>
                  <SearchIcon className="transition-colors duration-350 ease-in-out dark:stroke-white" />
                </picture>
              </Button>
              {foundedNewsModal && (
                <ul className="absolute h-30 overflow-y-auto -bottom-2 translate-y-full left-0 right-0 p-4 rounded-lg bg-white z-20 shadow-[0_0_10px_rgba(0,0,0,10%)]">
                  {foundedNews.length > 0 ? (
                    foundedNews.map((el) => (
                      <li
                        key={el.id}
                        className="not-last:border-b not-last:pb-2 pt-2 not-last:border-[rgba(0,0,0,10%)]"
                      >
                        <Link
                          to={`/news/${el.section_slug}/${el.id}`}
                          className="flex justify-start items-start gap-x-3"
                        >
                          <picture className="inline-block rounded-full p-2 border border-solid border-[rgba(0,0,0,10%)]">
                            <FileIcon className="w-3.5 h-3.5" />
                          </picture>
                          <div className="">
                            <p className="text-sm line-clamp-2 text-ellipsis">
                              {el.title}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li className="h-full flex justify-center items-center">No any items found</li>
                  )}
                </ul>
              )}
            </form>
            <div
              className="w-14 h-7 rounded-full relative cursor-pointer p-1 transition-colors duration-300 ease-linear
                 bg-main-black dark:bg-white"
              onClick={handleChangeMode}
            >
              <div
                className={`absolute top-1/2 left-1 -translate-y-1/2 w-5 h-5 rounded-full transition-transform duration-350 ease-out transform bg-white dark:bg-main-black ${
                  isDark ? "translate-x-0" : " translate-x-7"
                }`}
              >
                <picture
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                    isDark ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <MoonIcon className="w-3.5 h-3.5 dark:stroke-white" />
                </picture>
                <picture
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
                    isDark ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <SunIcon className="w-3.5 h-3.5" />
                </picture>
              </div>
            </div>
          </div>
        </div>
        <Link to="/">
          <picture>
            <MainLogoIcon className="transition-colors duration-350 ease-in-out dark:fill-white" />
          </picture>
        </Link>
        <nav className="py-[13px] border-y border-solid border-main-black w-full transition-colors duration-350 ease-in-out dark:border-white">
          <ul className="flex justify-center items-center gap-x-10">
            {PATHS.map((path, i) => (
              <li key={i}>
                <NavLink
                  to={path.path}
                  className={({ isActive }) =>
                    `text-[18px] font-medium leading-4.5 -tracking-[0.6] capitalize transition-colors duration-350 ease-in-out ${
                      isActive
                        ? "text-main-red"
                        : "text-main-black dark:text-white"
                    }`
                  }
                >
                  {path.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
