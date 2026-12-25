---
title: "用 Cloudflare Pages 放博客：省心的选择"
description: "不买服务器，推送代码就能自动上线。"
pubDate: 2026-12-14T09:00
tags:
  - "数码折腾"
  - "博客"
  - "指南"
cover: ../../../assets/uploads/cover-cloudflare-free-blog.jpg
draft: false
recommend: false
---

个人博客访问量不大，专门租服务器有些浪费。静态博客配合 Cloudflare Pages 是一个省心的组合。

## 它怎么工作

文章和代码放在 GitHub 仓库里。每次提交，Cloudflare 自动构建网页，几分钟后就能看到更新。

## 搭建步骤

1. 在 Cloudflare 控制台创建 Pages 项目，连接 GitHub 仓库
2. 填写构建命令和输出目录（按模板说明填）
3. 部署成功后绑定自己的域名
4. 需要的话，把 `www` 跳转到主域名

## 要留意的地方

- 免费额度够个人使用，但规则可能调整，以官网为准
- 构建失败时先看日志最后几行
- 国内访问速度因网络而异

少花时间维护机器，多花时间写点东西，这才是博客的意义。
