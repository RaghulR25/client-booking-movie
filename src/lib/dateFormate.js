// src/lib/dateFormate.js

export const dateFormat = (date) => {
  return new Date(date).toLocaleString("en-IN", {
    weekday: "short",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
    timeZone: "Asia/Kolkata",
  });
};
