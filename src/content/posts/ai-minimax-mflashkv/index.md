---
title: "MiniMax 开源 MFlashKV：让 GPU 直读 SSD 缓存"
description: "用 NVMe SSD 扩展大模型推理的 KV 缓存。"
pubDate: 2026-12-08
tags:
  - "GitHub AI"
  - "MiniMax"
  - "推理优化"
cover: ../../../assets/uploads/cover-ai-minimax-mflashkv.jpg
draft: false
---

MiniMax 开源了 [MFlashKV](https://github.com/MiniMax-AI/MFlashKV)，让 GPU 直接读写 NVMe SSD，用来存放大模型推理中的 KV 缓存。

## 官方公布的数据
- 在显存放不下缓存的场景下，吞吐仍能达到约 47.6K token/s，而纯显存方案降到约 2.1K。
- SSD 每 GB 成本约 1.25 美元，HBM 约 220 美元。

## 使用前提
开源的是 I/O 引擎部分（MIT 许可），模型需要配合训练；硬件要求较高，适合数据中心，不适合个人电脑。以上性能数据来自厂商测试。

## 来源
- [MarkTechPost：MFlashKV 解读](https://www.marktechpost.com/2026/12/09/minimax-mflashkv-ssd-kv-cache-engine/)

> 本文由 AI 根据公开报道整理，请以原始来源为准。
