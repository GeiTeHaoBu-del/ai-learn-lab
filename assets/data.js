window.LEARN_SITE = {
  storageKey: "ai_concept_depth_v2_106",
  notesKey: "ai_lab_notes_v1",
  profile: {
    title: "AI 应用开发学习工作台",
    subtitle: "真数学仿真 + PyTorch/NumPy 代码对照 + 手机高清 DPR 交互。覆盖 30 个深度实验室（S1–S12、A1–A12、N1–N6），从 Micrograd 计算图、Transformer 全链路到 JEPA 与 RSI。",
    currentStage: "L2 · 深度学习地基（30 个交互实验室就绪）",
    stageNote: "已完成第一轮全面深度审计与重构：淘汰硬编码假曲线，升级真算法仿真、统一抽屉导航与概念一键打卡。",
    updatedAt: "2026-12-21",
  },
  labGroups: [
    { key: "core",  label: "数学、梯度与核心机制 (L0–L2)" },
    { key: "ml",    label: "经典机器学习与集成 (L1)" },
    { key: "trans", label: "Transformer 全链路拆解 (L3)" },
    { key: "llm",   label: "推理、Scaling 与分布式 (L4)" },
    { key: "gen",   label: "生成模型与对齐推理 (L4–L5)" },
    { key: "agent", label: "Agent、RAG 与前沿 JEPA/RSI (L6–L7)" },
  ],
  labs: [
    // core
    { id: "N3", group: "core",  tier: "N", title: "Micrograd 计算图与逐节点反向微分", status: "live", href: "labs/micrograd.html", concepts: ["c03", "c04", "c28"], desc: "真拓扑排序 DAG：改输入值或点节点，逐步看 forward 数值、局部导数与 backward 梯度相乘。" },
    { id: "S1", group: "core",  tier: "S", title: "MLP 前向/反向传播与 XOR 实验室", status: "live", href: "labs/mlp-backprop.html", concepts: ["c25", "c26", "c27", "c28"], desc: "真跑 2→2→1 网络，单步观察前向流动、算损失、梯度倒流与 XOR 决策边界弯曲。" },
    { id: "S2", group: "core",  tier: "S", title: "MSE vs 交叉熵梯度实验室", status: "live", href: "labs/mse-vs-ce.html", concepts: ["c07", "c08", "c14"], desc: "拖动 p 对比 Loss、Sigmoid 斜率与总梯度，自带 80 步赛跑动画。" },
    { id: "S3", group: "core",  tier: "S", title: "矩阵乘法与张量 Shape [B,T,D]", status: "live", href: "labs/matrix-shape.html", concepts: ["c02", "c27"], desc: "调节 B/T/D/H 实时看内维对齐、偏置广播、参数量与并行 MACs。" },
    { id: "S4", group: "core",  tier: "S", title: "残差连接与梯度消失 / 爆炸", status: "live", href: "labs/residual-grad.html", concepts: ["c04", "c30", "c31"], desc: "对比普通链式连乘与 y = x + F(x) 残差高速路在 4–50 层深网里的梯度。" },
    { id: "S5", group: "core",  tier: "S", title: "LayerNorm vs BatchNorm vs RMSNorm", status: "live", href: "labs/norm-compare.html", concepts: ["c32"], desc: "网格高亮三种归一化的统计维度方向。" },
    { id: "A1", group: "core",  tier: "A", title: "激活函数与导数曲线对比", status: "live", href: "labs/activations.html", concepts: ["c26"], desc: "叠加对比 Sigmoid / Tanh / ReLU / LeakyReLU / GELU / SiLU 函数与导数。" },
    { id: "A2", group: "core",  tier: "A", title: "CNN 卷积核滑窗与特征提取", status: "live", href: "labs/cnn-conv.html", concepts: ["c37", "c38"], desc: "3×3 卷积核在 5×5 图像上逐格滑窗点积，实时算出特征图。" },
    { id: "NN1", group: "core", tier: "S", title: "3D 立体 CNN 端到端动画大屏（小方块 → 1D 向量）", status: "live", href: "labs/cnn-pipeline.html", concepts: ["c37", "c38", "c27"], desc: "可拖拽旋转 3D 视角的大屏体素动画！真实训练 FC 分类头（| / — / + / 0 全 >98% 准确率）。" },
    { id: "A3", group: "core",  tier: "A", title: "优化器峡谷赛跑 (SGD/Momentum/Adam)", status: "live", href: "labs/optimizers.html", concepts: ["c09", "c23", "c34"], desc: "狭长损失峡谷上对比 SGD 震荡、Momentum 冲刺与 Adam 自适应轨迹。" },
    { id: "A4", group: "core",  tier: "A", title: "LSTM 门控记忆传送带", status: "live", href: "labs/lstm-gates.html", concepts: ["c39", "c40"], desc: "手动调节遗忘/输入/输出门，直观理解细胞状态保留长期记忆。" },

    // ml
    { id: "A5", group: "ml",    tier: "A", title: "K-Means 聚类迭代动画", status: "live", href: "labs/kmeans.html", concepts: ["c21"], desc: "单步或自动执行「归组 → 移质心 → 收敛」。" },
    { id: "A6", group: "ml",    tier: "A", title: "真 CART 决策树切分与基尼系数引擎", status: "live", href: "labs/decision-tree.html", concepts: ["c10", "c17", "c18"], desc: "重做真算法：遍历全部候选切点算 Gini 增益、递归建树、实时画边界与真实 train/val 准确率！" },
    { id: "A7", group: "ml",    tier: "A", title: "Bagging vs Boosting 集成学习", status: "live", href: "labs/ensemble.html", concepts: ["c19", "c20"], desc: "验证独立医生多数投票数学与 GBDT 逐树拟合残差。" },

    // trans
    { id: "N4", group: "trans", tier: "N", title: "BPE 子词分词逐轮合并演示器", status: "live", href: "labs/bpe-tokenizer.html", concepts: ["c42"], desc: "输入任意中英文句子，真实统计相邻 pair 频率并单步合并生成词表！" },
    { id: "S6", group: "trans", tier: "S", title: "真 Q/K/V 自注意力 + 多头并行实验室", status: "live", href: "labs/attention-qkv.html", concepts: ["c48", "c49", "c50", "c51"], desc: "重做真矩阵乘：真随机向量演示 √d_k 方差缩放、Multi-Head 子空间切换与 P·V 输出合成。" },
    { id: "S7", group: "trans", tier: "S", title: "RoPE 旋转位置编码二维圆盘", status: "live", href: "labs/rope.html", concepts: ["c46", "c47"], desc: "拖动 m/n 并整体平移，亲眼验证点积夹角只取决于相对距离 m−n。" },
    { id: "N1", group: "trans", tier: "N", title: "完整 Transformer Block 全链路追踪器", status: "live", href: "labs/transformer-block.html", concepts: ["c52", "c53"], desc: "串联 Emb→Norm→QKV→Add→FFN→LM Head，追踪每步 [B,T,D] 与参数占比。" },
    { id: "S9", group: "trans", tier: "S", title: "FlashAttention SRAM 分块 Tiling", status: "live", href: "labs/flash-attention.html", concepts: ["c56"], desc: "动态对比 HBM 反复读写与 SRAM 分块 Online Softmax。" },

    // llm
    { id: "N2", group: "llm",   tier: "N", title: "MHA/MQA/GQA/MLA + 真 KV Cache 显存计算器", status: "live", href: "labs/kv-gqa-mla.html", concepts: ["c54", "c55", "c63", "c64"], desc: "真实公式算 L/H/H_kv/d/B/T/dtype 显存占用，直观对比 DeepSeek MLA 与 GQA。" },
    { id: "A8", group: "llm",   tier: "A", title: "KV Cache 与 PagedAttention 分页", status: "live", href: "labs/kv-cache.html", concepts: ["c63", "c64"], desc: "对比传统连续分配碎片浪费与 vLLM 虚拟内存分页、Prefix Caching。" },
    { id: "A9", group: "llm",   tier: "A", title: "MoE 稀疏专家路由分发", status: "live", href: "labs/moe-router.html", concepts: ["c61"], desc: "点击不同 Token 看 Router 激活 Top-2 专家，理解总参大、激活小。" },
    { id: "S8", group: "llm",   tier: "S", title: "解码采样（Temperature / Top-K / Top-P）", status: "live", href: "labs/sampling.html", concepts: ["c62"], desc: "拖动温度与截断门槛实时观察分布并模拟抽词。" },
    { id: "N5", group: "llm",   tier: "N", title: "Chinchilla Scaling Laws & 分布式并行模拟器", status: "live", href: "labs/scaling-distributed.html", concepts: ["c60", "c66"], desc: "固定算力找最优 N/D 配比，在 GPU 网格可视化 DP/TP/PP/ZeRO-1/2/3 显存切分。" },
    { id: "S10", group: "llm",  tier: "S", title: "LoRA 低秩分解参数与显存对比", status: "live", href: "labs/lora.html", concepts: ["c75"], desc: "调节 d 与秩 r，实时看 W + B·A 参数压缩比。" },

    // gen
    { id: "A10", group: "gen",  tier: "A", title: "真 DDPM 扩散方程与 Flow Matching 演示", status: "live", href: "labs/diffusion.html", concepts: ["c69", "c70"], desc: "重做真方差保持公式 √ᾱ·x₀ + √(1−ᾱ)·ε，对比 Linear/Cosine 调度与信噪比曲线。" },
    { id: "A11", group: "gen",  tier: "A", title: "RLHF / DPO / GRPO 真数学计算与显存沙盘", status: "live", href: "labs/rlhf-dpo-grpo.html", concepts: ["c76", "c77", "c78", "c80"], desc: "重做真计算：编辑回答得分实时算 GRPO 相对优势、调 DPO β 看梯度与三代显存构成！" },

    // agent
    { id: "N6", group: "agent", tier: "N", title: "Constrained JSON Decoding 语法掩码", status: "live", href: "labs/constrained-json.html", concepts: ["c85"], desc: "真实 FSM 状态机在 Softmax 前屏蔽非法 Token logits，100% 保证合法 JSON。" },
    { id: "A12", group: "agent", tier: "A", title: "真中文微语料 RAG 混合检索实验室", status: "live", href: "labs/agent-rag.html", concepts: ["c86", "c87", "c90", "c91"], desc: "重做真检索：输入查询实时跑 BM25 + 向量余弦 + RRF 融合排序与 Rerank 精排！" },
    { id: "S11", group: "agent", tier: "S", title: "真 JEPA 双编码器与 VICReg 协方差防坍缩", status: "live", href: "labs/jepa.html", concepts: ["c97", "c98", "c99", "c100", "c101", "c102"], desc: "重做真数值仿真：真 EMA 更新 + 特征协方差热力图 + 开关方差正则亲眼看坍缩！" },
    { id: "S12", group: "agent", tier: "S", title: "真 RSI 自博弈 / STaR 闭环仿真沙盘", status: "live", href: "labs/rsi.html", concepts: ["c103", "c104", "c105", "c106"], desc: "重做真蒙特卡洛采样：弱验证器漏洞概率/真实锚点比例可调，真复现 Reward Hacking！" },
  ],
  recentMilestones: [
    { date: "2026-12-21", text: "完成 Helium High 深度审计重构：统一 shell.js 抽屉导航 + 概念一键打卡，7 个核心实验升级为真数学仿真，新增 N1–N6（共 30 个深度实验室）。" },
    { date: "2026-12-20", text: "上线全部 12 个 S 级核心交互实验室（S1–S12）。" },
    { date: "2026-12-19", text: "上线个人学习网站（GitHub Pages），打通手机远程访问。" },
    { date: "2026-12-15", text: "完成《AI 技术提出时间轴》详尽版与《106 个原子概念深度轴》（L0–L7）。" },
    { date: "2026-10-12", text: "完成机器学习域第一轮冲刺：全景导图、11 模块总结与杠杆答疑。" },
  ],
  conceptTotal: 106,
  defaultDoneIds: [
    "c01","c03","c05","c06","c07","c08","c09","c10","c11","c12",
    "c13","c14","c17","c18","c19","c20","c21","c22","c23","c24","c59"
  ],
};

// Auto-build concept -> lab link map (Single Source of Truth)
window.LEARN_SITE.conceptLabMap = {};
window.LEARN_SITE.labs.forEach((lab) => {
  (lab.concepts || []).forEach((cid) => {
    if (!window.LEARN_SITE.conceptLabMap[cid]) {
      window.LEARN_SITE.conceptLabMap[cid] = { id: lab.id, title: lab.title, href: lab.href };
    }
  });
});

window.getConceptProgress = function () {
  const site = window.LEARN_SITE;
  const state = {};
  site.defaultDoneIds.forEach((id) => { state[id] = "done"; });
  try {
    const saved = JSON.parse(localStorage.getItem(site.storageKey) || "{}");
    Object.assign(state, saved);
  } catch (_) {}
  let done = 0, doing = 0;
  Object.values(state).forEach((v) => {
    if (v === "done") done++;
    else if (v === "doing") doing++;
  });
  return { state, total: site.conceptTotal, done, doing, todo: Math.max(0, site.conceptTotal - done - doing) };
};

window.setConceptStatus = function (cid, status) {
  const site = window.LEARN_SITE;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(site.storageKey) || "{}"); } catch (_) {}
  saved[cid] = status;
  try { localStorage.setItem(site.storageKey, JSON.stringify(saved)); } catch (_) {}
  return status;
};
