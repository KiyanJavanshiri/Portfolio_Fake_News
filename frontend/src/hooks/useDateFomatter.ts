import React from "react";

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_OF_WEEK = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const useDateFormatter = (date: Date | string) => {
  const correctDate = typeof date === "string" ? new Date(date) : date;
  const monthIndex = correctDate.getMonth();
  const dayOfWeekIndex = correctDate.getDay();
  const year = correctDate.getFullYear();
  const dayOfMonth = correctDate.getDate();
  return {
    year: year,
    month: MONTH_NAMES[monthIndex],
    dayOfMonth: dayOfMonth,
    dayOfWeek: DAY_OF_WEEK[dayOfWeekIndex],
  };
};

export { useDateFormatter };
