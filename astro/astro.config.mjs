import { satteri } from "@astrojs/markdown-satteri";
import { defineConfig } from "astro/config";

export default defineConfig({
  markdown: { processor: satteri({ features: { smartPunctuation: false } }), syntaxHighlight: false },
  site: "https://blog.melbourneandrew.com",
  trailingSlash: "always",
});
