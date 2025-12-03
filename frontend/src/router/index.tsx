import React from "react";
import { Routes, Route } from "react-router";
import Home from "@/pages/Home";
import NewsListPage from "@/pages/NewsListPage";
import NewsDetailsPage from "@/pages/NewsDetailsPage";
import NotFoundPage from "@/pages/NotFoundPage";

export default () => {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/news/:section_slug" element={<NewsListPage/>} />
      <Route path="/news/:section_slug/:id" element={<NewsDetailsPage/>} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
