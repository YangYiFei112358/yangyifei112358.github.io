export const siteContent = {
  name: "Yang Yifei",
  shortName: "YANG YIFEI",
  role: "[职业 / 专业 / 关注方向]",
  location: "[所在城市 · 时区]",
  availability: "PROFILE IN PROGRESS",
  description:
    "Yang Yifei 的个人主页，计划展示个人介绍、代表项目、能力方向、经历与联系方式。",
  hero: {
    lines: ["你好，我是", "Yang Yifei。", "这里是我的数字名片。"],
    intro:
      "[可以写 40–80 字：你现在的身份、擅长的方向，以及希望通过这个主页认识怎样的人、获得怎样的机会。]",
  },
  status: {
    currently: "[当前正在做的项目 / 学习目标 / 求职或合作状态]",
    focus: "[3 个关键词，例如 Front-end · AI · Design]",
    response: "[常用联系渠道，以及大概的回复时间]",
  },
  about: {
    lead: "[一句最能代表你的自我介绍、工作原则或长期相信的事情。]",
    paragraphs: [
      "[个人背景：可以写学校、专业、当前职业、转型经历，或者你是怎样开始关注这个领域的。]",
      "[工作方式：可以写你擅长解决的问题、喜欢的协作方式、看重的品质，以及目前正在寻找的方向。]",
    ],
  },
  guidance: {
    work: "这里可以放 1–3 个最能代表你的项目、作品、实习案例、开源仓库或文章。",
    capabilities: "能力不一定只是技术栈，也可以按专业方向、工具、工作方式和兴趣来组织。",
  },
  projects: [
    {
      number: "01",
      title: "[代表项目 / 作品名称]",
      summary: "[一句话说明它是什么、为谁解决了什么问题。]",
      disciplines: "[你的角色 · 使用的技术 / 工具]",
      year: "[年份]",
      note: "建议补充：你具体负责什么、遇到的难点、最终结果，以及项目链接。",
    },
    {
      number: "02",
      title: "[工作案例 / 实习项目]",
      summary: "[可以是团队项目，重点写清你的个人贡献。]",
      disciplines: "[职责 · 技能 · 协作对象]",
      year: "[年份]",
      note: "如果内容不能公开，可以只写背景、方法和可披露的成果，不必透露敏感信息。",
    },
    {
      number: "03",
      title: "[开源 / 个人实验 / 文章]",
      summary: "[也可以放一个小而完整、真正体现兴趣的个人作品。]",
      disciplines: "[主题 · 技术 / 工具]",
      year: "[年份]",
      note: "没有三个项目也没关系，先保留一个最有代表性的内容即可。",
    },
  ],
  capabilities: [
    {
      number: "01",
      title: "[专业方向]",
      text: "可以写你主要研究或工作的领域，以及你最擅长解决哪类问题。",
    },
    {
      number: "02",
      title: "[核心技能]",
      text: "可以列语言、框架、设计工具、数据分析、写作或其他可验证的技能。",
    },
    {
      number: "03",
      title: "[工作方式]",
      text: "例如快速学习、独立推进、跨团队协作、把复杂问题整理清楚等。",
    },
    {
      number: "04",
      title: "[兴趣与探索]",
      text: "可以写你在工作之外长期关注、持续学习或想深入研究的方向。",
    },
  ],
  experience: [
    {
      period: "[起止时间]",
      organization: "[公司 / 学校 / 团队]",
      position: "[职位 / 专业 / 角色]",
    },
    {
      period: "[起止时间]",
      organization: "[上一段经历，可选]",
      position: "[职位 / 专业 / 角色]",
    },
  ],
  now: "[最近在做什么、学习什么、读什么，或者正在寻找怎样的工作、项目与合作机会。]",
  contact: {
    headline: "你希望别人因为什么联系你？",
    copy:
      "可以公开邮箱、GitHub、个人博客或常用职业平台；暂时不想公开的渠道可以先不放。",
    email: "",
    emailPlaceholder: "[邮箱地址 / 最直接的联系方式]",
    socials: [
      {
        label: "GitHub",
        href: "",
        hint: "代码、开源仓库与项目",
      },
      {
        label: "Blog / Notes",
        href: "",
        hint: "文章、笔记与长期思考",
      },
      {
        label: "LinkedIn / 其他平台",
        href: "",
        hint: "任选你实际使用的平台",
      },
    ],
  },
} as const;
