window.LEARN_SITE = {
  storageKey: "ai_concept_depth_v2_106",
  profile: {
    title: "AI 应用开发学习工作台",
    subtitle: "建图 → 交互理解机制 → 动手实践。把最难懂的神经网络、梯度、注意力与前沿世界模型变成手机上也能点开操作的实验。",
    currentStage: "L2 · 深度学习地基",
    stageNote: "L0/L1（机器学习与训练底座）已完成第一轮冲刺，正在攻克矩阵 Shape、MLP 反向传播与梯度机制。",
    updatedAt: "2026-12-19",
  },
  labs: [
    {
      id: "S1",
      title: "MLP 前向/反向传播与 XOR 实验室",
      status: "live",
      href: "labs/mlp-backprop.html",
      concepts: ["c25", "c26", "c27", "c28"],
      desc: "亲眼看见输入数字怎么顺着连线前向流动、算误差、再倒着回传梯度改权重，并实时看 XOR 决策边界怎么从直线被掰弯。",
    },
    {
      id: "S2",
      title: "MSE vs 交叉熵梯度实验室",
      status: "live",
      href: "labs/mse-vs-ce.html",
      concepts: ["c07", "c08", "c14"],
      desc: "拖动预测概率 p 从 0.01 到 0.9999，实时对比 Loss、Sigmoid 斜率与最终传回的梯度，并用赛跑动画看谁真正学得动。",
    },
    {
      id: "S3",
      title: "矩阵乘法与张量 Shape [B,T,D]",
      status: "planned",
      href: "",
      concepts: ["c02"],
      desc: "下一批上线：动态调节 B/T/D 演示并行矩阵乘与广播加法。",
    },
    {
      id: "S4",
      title: "残差连接与梯度消失 / 爆炸",
      status: "planned",
      href: "",
      concepts: ["c04", "c30", "c31"],
      desc: "下一批上线：滑块调网络层数，对比连乘衰减与 +x 残差高速路。",
    },
    {
      id: "S6",
      title: "Self-Attention（Q/K/V、√d_k、Mask）",
      status: "planned",
      href: "",
      concepts: ["c48", "c49", "c50", "c51"],
      desc: "下一批上线：点词高亮注意力权重，开关 Causal Mask 观察掩码。",
    },
    {
      id: "S11",
      title: "JEPA 双编码器与防坍缩",
      status: "planned",
      href: "",
      concepts: ["c98", "c99", "c100"],
      desc: "后续上线：开关 Stop-Grad / EMA 演示隐空间表示坍缩。",
    },
  ],
  recentMilestones: [
    { date: "2026-12-19", text: "确定个人学习网站与 S/A/B 交互分级计划，上线首批 S1（MLP）与 S2（MSE vs 交叉熵）交互实验。" },
    { date: "2026-12-15", text: "完成《AI 技术提出时间轴》详尽版与《106 个原子概念深度轴》（L0–L7，直达 JEPA 与 RSI）。" },
    { date: "2026-12-14", text: "自研并推送 2 个零依赖 Obsidian 插件（右键模板新建笔记 / 代码查看编辑器）。" },
    { date: "2026-10-12", text: "完成机器学习域第一轮冲刺：全景导图、11 模块总结、杠杆答疑与欠拟合/惩罚曲线实验。" },
  ],
  // S 级概念 -> 对应交互实验链接
  conceptLabMap: {
    c07: "labs/mse-vs-ce.html",
    c08: "labs/mse-vs-ce.html",
    c14: "labs/mse-vs-ce.html",
    c25: "labs/mlp-backprop.html",
    c26: "labs/mlp-backprop.html",
    c27: "labs/mlp-backprop.html",
    c28: "labs/mlp-backprop.html",
  },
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
