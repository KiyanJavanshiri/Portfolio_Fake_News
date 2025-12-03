import React from "react";
import { Link } from "react-router";

const NotFoundPage = () => {
  return (
    <div className="text-center absolute top-[80%] left-1/2 -translate-1/2">
      <p className="text-5xl text-main-black font-medium mb-1 transition-colors duration-350 ease-in-out dark:text-white">404</p>
      <p className="text-xl text-main-black font-medium mb-6 transition-colors duration-350 ease-in-out dark:text-white">This page was not founded</p>
      <Link to={"/"} className="inline-block px-6 py-3 rounded-[10px] bg-main-black text-xl text-white leading-4.5 transition-colors duration-350 ease-in-out dark:bg-white dark:text-main-black">Return to Homepage</Link>
    </div>
  );
};

export default NotFoundPage;
