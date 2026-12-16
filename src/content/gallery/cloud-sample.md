---
title: "云端样片"
description: "外部图床 HTTPS 直链示例：image 字段不局限于本地文件，也可以直接引用外部图片地址。"
date: 2026-12-05
category: "摄影"
image: "https://picsum.photos/seed/fuwari-gallery/1200/1500"
exif: "External image · HTTPS direct link"
draft: false
---

这条作品用来验证画廊的双模式：本地图片走 Astro 图片优化，外部 HTTPS 直链则原样作为 `<img>` 的 `src` 使用。正式发布时替换成你自己的图床地址即可。
