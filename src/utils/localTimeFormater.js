export const localTimeFormater = (utcDateString) => {
  if (!utcDateString) return "N/A";

  const date = new Date(utcDateString);

  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  });
};