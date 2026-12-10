import { sidebar } from "vuepress-theme-hope";

// 图标：https://theme-hope.vuejs.press/zh/guide/interface/icon.html#%E8%AE%BE%E7%BD%AE%E5%9B%BE%E6%A0%87
// https://fontawesome.com/search?m=free&o=r
export default sidebar({
  "": [
    // {
    //   text: "加密目录",
    //   icon: "material-symbols:encrypted",
    //   prefix: "/encrypt/",
    //   collapsible: true,
    //   children: "structure",
    // },
  ],
  // 专题区（独立侧边栏）
  // "/apps/topic/": "structure",

  // 生活 · 悟饭（按文档顺序：菜谱 → 甜品 → 特调，各自按目录结构展开）
  "/生活/悟饭/": [
    {
      text: "菜谱",
      icon: "fa6-solid:utensils",
      prefix: "菜谱/",
      collapsible: true,
      children: "structure",
    },
    {
      text: "甜品",
      icon: "fa6-solid:cake-candles",
      prefix: "甜品/",
      collapsible: true,
      children: "structure",
    },
    {
      text: "特调",
      icon: "fa6-solid:martini-glass-citrus",
      prefix: "特调/",
      collapsible: true,
      children: "structure",
    },
  ],
});
