window.LEARN_SITE = {
  storageKey: "ai_concept_depth_v2_106",
  profile: {
    title: "AI 应用开发学习工作台",
    subtitle: "建图 → 交互理解机制 → 动手实践。已上线12 个 S 级 + 4 个神经网络核心 A 级交互实验室（共 16 个），覆盖 MLP、梯度、Transformer、推理加速、LoRA 到 JEPA 与 RSI。",
    currentStage: "L2 · 深度学习地基（12 个交互实验已全部就绪）",
    stageNote: "L0/L1（机器学习与训练底座）已完成第一轮冲刺，可随时通过概念深度轴与 12 个交互实验室逐关攻克。",
    updatedAt: "2026-12-20",
  },
  labs: [
    {
      id: "S1",
      title: "MLP 前向/反向传播与 XOR 实验室",
      status: "live",
      href: "labs/mlp-backprop.html",
      concepts: ["c25", "c26", "c27", "c28"],
      desc: "单步观察前向流动、算损失、梯度倒流与权重更新，实时看 XOR 决策边界怎么被掰弯。",
    },
    {
      id: "S2",
      title: "MSE vs 交叉熵梯度实验室",
      status: "live",
      href: "labs/mse-vs-ce.html",
      concepts: ["c07", "c08", "c14"],
      desc: "拖动预测概率 p 对比 Loss、Sigmoid 斜率与总梯度，自带 80 步赛跑动画。",
    },
    {
      id: "S3",
      title: "矩阵乘法与张量 Shape [B,T,D]",
      status: "live",
      href: "labs/matrix-shape.html",
      concepts: ["c02", "c27"],
      desc: "调节 B/T/D/H 实时看内维对齐、偏置广播、参数量与并行乘加运算量。",
    },
    {
      id: "S4",
      title: "残差连接与梯度消失 / 爆炸",
      status: "live",
      href: "labs/residual-grad.html",
      concepts: ["c04", "c30", "c31"],
      desc: "对比普通链式连乘与 y = x + F(x) 残差高速路在 4–50 层深网里的梯度柱状图。",
    },
    {
      id: "S5",
      title: "LayerNorm vs BatchNorm vs RMSNorm",
      status: "live",
      href: "labs/norm-compare.html",
      concepts: ["c32"],
      desc: "网格高亮三种归一化的统计维度方向，直观理解为何 Transformer 不用 BN。",
    },
    {
      id: "S6",
      title: "Self-Attention（Q/K/V、√d_k、Mask）",
      status: "live",
      href: "labs/attention-qkv.html",
      concepts: ["c48", "c49", "c50", "c51"],
      desc: "点词高亮注意力连线，开关 Causal Mask 与 √d_k 缩放观察 Softmax 饱和。",
    },
    {
      id: "S7",
      title: "RoPE 旋转位置编码二维圆盘",
      status: "live",
      href: "labs/rope.html",
      concepts: ["c46", "c47"],
      desc: "拖动两词位置 m/n 并同时平移，亲眼验证点积夹角只取决于相对距离 m−n。",
    },
    {
      id: "S8",
      title: "解码采样（Temperature / Top-K / Top-P）",
      status: "live",
      href: "labs/sampling.html",
      concepts: ["c62"],
      desc: "拖动温度与截断门槛实时观察候选词分布变化，并模拟抽取下一个 Token。",
    },
    {
      id: "S9",
      title: "FlashAttention SRAM 分块 Tiling",
      status: "live",
      href: "labs/flash-attention.html",
      concepts: ["c56"],
      desc: "动态对比标准 HBM 反复读写与 SRAM 分块 Online Softmax 的显存搬运与 O(N) 压缩。",
    },
    {
      id: "S10",
      title: "LoRA 低秩分解参数与显存对比",
      status: "live",
      href: "labs/lora.html",
      concepts: ["c75"],
      desc: "调节维度 d 与秩 r，可视化 W + B·A 结构并实时计算参数节省倍数。",
    },
    {
      id: "S11",
      title: "JEPA 双编码器与防表示坍缩",
      status: "live",
      href: "labs/jepa.html",
      concepts: ["c97", "c98", "c99", "c100", "c101", "c102"],
      desc: "开关 Stop-Gradient / EMA 与方差正则，演示无解码器世界模型如何避免塌成一个废点。",
    },
    {
      id: "S12",
      title: "RSI 闭环与 Reward Hacking",
      status: "live",
      href: "labs/rsi.html",
      concepts: ["c103", "c104", "c105", "c106"],
      desc: "模拟 25 轮自我迭代，对比弱 Verifier 刷分崩盘、模型崩溃与强验证器正向飞轮。",
    },
    {
      id: "A1",
      title: "激活函数与导数曲线对比",
      status: "live",
      href: "labs/activations.html",
      concepts: ["c26"],
      desc: "叠加对比 Sigmoid / Tanh / ReLU / LeakyReLU / GELU / SiLU 的函数值与导数斜率。",
    },
    {
      id: "A2",
      title: "CNN 卷积核滑窗与特征提取",
      status: "live",
      href: "labs/cnn-conv.html",
      concepts: ["c37", "c38"],
      desc: "3×3 卷积核在 5×5 图像上逐格滑窗点积，实时算出竖边缘/横边缘/锐化特征图。",
    },
    {
      id: "A3",
      title: "优化器峡谷赛跑 (SGD/Momentum/Adam)",
      status: "live",
      href: "labs/optimizers.html",
      concepts: ["c09", "c23", "c34"],
      desc: "在狭长损失峡谷上对比 SGD 震荡、Momentum 冲刺与 Adam 自适应步长轨迹。",
    },
    {
      id: "A4",
      title: "LSTM 门控记忆传送带",
      status: "live",
      href: "labs/lstm-gates.html",
      concepts: ["c39", "c40"],
      desc: "手动调节遗忘门/输入门/输出门，直观理解细胞状态如何保留长期记忆。",
    },
  ],
  recentMilestones: [
    { date: "2026-12-20", text: "12 个 S 级 + 4 个神经网络核心 A 级交互实验室（共 16 个）（S1–S12）上线，覆盖从 MLP 到 JEPA / RSI。" },
    { date: "2026-12-19", text: "上线个人学习网站（GitHub Pages），首批上线 S1（MLP）与 S2（MSE vs 交叉熵）。" },
    { date: "2026-12-15", text: "完成《AI 技术提出时间轴》详尽版与《106 个原子概念深度轴》（L0–L7，直达 JEPA 与 RSI）。" },
    { date: "2026-12-14", text: "自研并推送 2 个零依赖 Obsidian 插件（右键模板新建笔记 / 代码查看编辑器）。" },
    { date: "2026-10-12", text: "完成机器学习域第一轮冲刺：全景导图、11 模块总结、杠杆答疑与欠拟合/惩罚曲线实验。" },
  ],
  conceptTotal: 106,
  defaultDoneIds: [
    "c01","c03","c05","c06","c07","c08","c09","c10","c11","c12",
    "c13","c14","c17","c18","c19","c20","c21","c22","c23","c24","c59"
  ],
};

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
