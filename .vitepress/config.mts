import { defineConfig } from "vitepress";
import SideBarConfig from "./sidebar.config.json";
import AutoSideBar from "./plugins/auto-side-bar";
import path from "path";
import { RssPlugin, RSSOptions } from "vitepress-plugin-rss";

const baseUrl = "https://wang-phil.github.io";
const RSS: RSSOptions = {
  title: "Phil's Blog",
  baseUrl,
  copyright: "Copyright (c) 2023-present, Phil",
};

import { buildMoments } from './moments.mjs'
buildMoments(import.meta.dirname + '/..')

export default defineConfig({
  title: "Phil's Blog",
  description: "Inspire Creativity, Enrich Life.",
  base: process.env.BASE ?? "/blog/",
  srcDir: "docs",
  themeConfig: {
    logo: {
      src: "https://github.com/Wang-Phil.png",
      style: {
        borderRadius: "50%",
      },
    },
    search: {
      provider: "local",
    },
    nav: [
      { text: '随想', link: '/moments/' },
      { text: "Home", link: "/" },
      { text: "🧑🏻‍💻 Tech", link: "/tech/" },
      { text: "✍🏼 Blog", link: "/blog/" },
      { text: "📖 Read", link: "/read/" },
      { text: "👋🏻 Life", link: "/life/" },
      { text: "⭐️ Me", link: "/me/" },
    ],
    sidebar: SideBarConfig,
    lastUpdated: {
      text: "Updated at",
      formatOptions: {
        dateStyle: "full",
        timeStyle: "medium",
      },
    },
    socialLinks: [
      { icon: "github", link: "https://github.com/Wang-Phil" },
    ],
    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2023-present Phil.",
    },
  },
  vite: {
    plugins: [
      AutoSideBar({
        docsDir: path.resolve(import.meta.dirname, "../docs"),
        rootPath: path.resolve(import.meta.dirname, "../"),
        configFilePath: path.resolve(import.meta.dirname, "./sidebar.config.json"),
      }),
      RssPlugin(RSS),
    ],
  },
});
