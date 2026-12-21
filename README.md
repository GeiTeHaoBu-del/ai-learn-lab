# AI 学习工作台（30 个交互式学习实验室）

纯静态、手机高清 DPR 友好的 AI 原理学习网站，零外部依赖，直接部署于 GitHub Pages。

## 核心内容
- **首页仪表盘 (`index.html`)**：进度条、按 L0–L7 分组的 30 个交互实验室入口、进度 JSON 导出/导入。
- **106 个原子概念深度轴 (`depth-axis.html`)**：支持依赖链追踪、筛选搜索、与实验页实时同步 `localStorage` 进度（单一真相源 `assets/data.js`）。
- **详尽版 AI 技术提出时间轴 (`timeline.html`)**：1805–2026「痛点 → 机制 → 演进」。
- **统一外壳 (`assets/shell.js`)**：全站搜索式实验抽屉、高清 DPR Canvas 适配、一键概念打卡、个人实验笔记（支持一键复制为 Obsidian Markdown）。
- **30 个交互实验室 (`labs/`)**：覆盖 `S1`–`S12`（核心机制）、`A1`–`A12`（神经网络/经典 ML/大模型/Agent）、`N1`–`N6`（Transformer Block 全链路、MHA/GQA/MLA + KV Cache 真显存计算器、Micrograd 计算图、BPE 分词逐轮合并、Chinchilla & 分布式并行、Constrained JSON Decoding）。
