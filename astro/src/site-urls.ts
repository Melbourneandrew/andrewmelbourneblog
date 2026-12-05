// Local preview builds can point to each other without changing production links.
export const sites = {
  portfolio: import.meta.env.PUBLIC_PORTFOLIO_URL || "https://melbourneandrew.com",
  blog: import.meta.env.PUBLIC_BLOG_URL || "https://blog.melbourneandrew.com",
  reading: import.meta.env.PUBLIC_READING_URL || "https://reading.melbourneandrew.com",
};
