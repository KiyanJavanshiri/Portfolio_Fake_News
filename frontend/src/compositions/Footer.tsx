import React from "react";
import { Link } from "react-router";
import MainLogoIcon from "@/assets/main-logo.svg?react";
import DropletIcon from "@/assets/droplet.svg?react";
import InstagramIcon from "@/assets/instagram.svg?react";
import LinkedinIcon from "@/assets/linkedin.svg?react";
import TwitterIcon from "@/assets/twitter.svg?react";
import TwitchIcon from "@/assets/twitch.svg?react";
import YouTubeIcon from "@/assets/youtube.svg?react";

const SOCIAL_LINKS = [
  {
    icon: <InstagramIcon className="w-5 h-5 transition-colors duration-350 ease-in-out dark:stroke-white" />,
    path: "/",
  },
  {
    icon: <LinkedinIcon className="w-5 h-5 transition-colors duration-350 ease-in-out dark:stroke-white" />,
    path: "/",
  },
  {
    icon: <YouTubeIcon className="w-5 h-5 transition-colors duration-350 ease-in-out dark:stroke-white" />,
    path: "/",
  },
  {
    icon: <TwitterIcon className="w-5 h-5 transition-colors duration-350 ease-in-out dark:stroke-white" />,
    path: "/",
  },
  {
    icon: <TwitchIcon className="w-5 h-5 transition-colors duration-350 ease-in-out dark:stroke-white" />,
    path: "/",
  },
];

const Footer = () => {
  return (
    <footer className="shrink-0 pt-4 pb-7.5 mt-25 border-t-4 border-solid border-main-black transition-colors duration-350 ease-in-out dark:border-white">
      <picture className="block mb-4">
        <MainLogoIcon className="h-11 w-[184px] transition-colors duration-350 ease-in-out dark:fill-white" />
      </picture>
      <div className="py-4 border-y border-solid border-main-black flex justify-between items-center transition-colors duration-350 ease-in-out dark:border-white">
        <div className="flex justify-start items-center gap-x-5">
          <picture>
            <DropletIcon className="w-5.5 h-5.5 transition-colors duration-350 ease-in-out dark:stroke-white" />
          </picture>
          <span className="font-extralight text-[14px] leading-4.5 -tracking-[0.3px] text-main-black transition-colors duration-350 ease-in-out dark:text-white">
            Copyright © {new Date().getFullYear()} - The News - All rights
            reserved
          </span>
        </div>
        <ul className="flex justify-center items-center gap-x-2">
          {SOCIAL_LINKS.map((el, i) => (
            <li key={i} className="p-1">
              <Link to={el.path}>{el.icon}</Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
