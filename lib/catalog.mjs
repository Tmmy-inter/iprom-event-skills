export const events = [
  {
    id: "trade-show",
    en: "Trade shows",
    zh: "行业展会参展",
  },
  {
    id: "expo",
    en: "Hosted expos",
    zh: "自办展览与博览会",
  },
  {
    id: "open-house",
    en: "Customer days",
    zh: "品牌客户日与开放日",
  },
  {
    id: "launch",
    en: "Launches & press previews",
    zh: "新品发布与媒体品鉴",
  },
  {
    id: "partner",
    en: "Partner conferences",
    zh: "经销商与伙伴大会",
  },
  {
    id: "summit",
    en: "Forums & summits",
    zh: "行业论坛与技术峰会",
  },
  {
    id: "roadshow",
    en: "Roadshows",
    zh: "多城市路演与巡展",
  },
  {
    id: "retail",
    en: "Pop-ups & retail",
    zh: "快闪与门店体验",
  },
];

export const industries = [
  {
    id: "industrial",
    en: "Industrial & automation",
    zh: "工业设备与自动化",
  },
  {
    id: "software",
    en: "Enterprise software",
    zh: "企业软件与数字服务",
  },
  {
    id: "medical",
    en: "Medical & life sciences",
    zh: "医疗器械与生命科学",
  },
  {
    id: "food",
    en: "Food & beverage",
    zh: "食品与饮料",
  },
  {
    id: "electronics",
    en: "Consumer electronics",
    zh: "消费电子与智能硬件",
  },
  {
    id: "lifestyle",
    en: "Fashion, beauty & lifestyle",
    zh: "时尚美妆与生活方式",
  },
  {
    id: "mobility",
    en: "Automotive & mobility",
    zh: "汽车与出行",
  },
  {
    id: "interiors",
    en: "Materials & interiors",
    zh: "建材与家居",
  },
];

const allEvents = events.map((event) => event.id);
const allIndustries = industries.map((industry) => industry.id);

export const skills = [
  {
    id: "booth-layout",
    en: "Booth layout",
    zh: "展位排布",
    eventIds: ["trade-show", "expo", "roadshow", "retail"],
    industryIds: allIndustries,
  },
  {
    id: "key-visual",
    en: "Key visual adaptation",
    zh: "主视觉延展",
    eventIds: allEvents,
    industryIds: allIndustries,
  },
  {
    id: "appointment-schedule",
    en: "Appointment scheduling",
    zh: "预约排程",
    eventIds: ["trade-show", "expo", "open-house", "partner", "summit", "roadshow", "launch"],
    industryIds: [
      "industrial",
      "software",
      "medical",
      "electronics",
      "mobility",
      "interiors",
      "lifestyle",
    ],
  },
  {
    id: "interactive-demo",
    en: "Interactive product demo",
    zh: "互动演示",
    eventIds: ["trade-show", "expo", "open-house", "launch", "partner", "roadshow", "retail"],
    industryIds: ["industrial", "software", "medical", "electronics", "mobility", "interiors"],
  },
  {
    id: "multilingual-brochure",
    en: "Multilingual brochure",
    zh: "多语言画册",
    eventIds: ["trade-show", "expo", "open-house", "launch", "partner", "roadshow", "retail"],
    industryIds: allIndustries,
  },
  {
    id: "venue-brief",
    en: "Venue brief extraction",
    zh: "场馆资料提取",
    eventIds: ["trade-show", "expo", "open-house", "launch", "partner", "summit", "roadshow"],
    industryIds: allIndustries,
  },
  {
    id: "screen-playlist",
    en: "Screen playlist",
    zh: "播放编排",
    eventIds: ["trade-show", "expo", "launch", "summit", "open-house", "roadshow", "partner"],
    industryIds: ["industrial", "software", "electronics", "mobility", "lifestyle", "medical"],
  },
  {
    id: "registration-page",
    en: "Event registration page",
    zh: "活动预约页",
    eventIds: allEvents,
    industryIds: allIndustries,
  },
  {
    id: "host-cue-cards",
    en: "Host cue cards",
    zh: "现场接待手卡",
    eventIds: allEvents,
    industryIds: allIndustries,
  },
  {
    id: "event-follow-up",
    en: "Post-event follow-up",
    zh: "会后跟进",
    eventIds: allEvents,
    industryIds: allIndustries,
  },
];

export const regions = [
  {
    id: "frankfurt",
    en: "Frankfurt",
    zh: "法兰克福",
  },
  {
    id: "dubai",
    en: "Dubai",
    zh: "迪拜",
  },
  {
    id: "singapore",
    en: "Singapore",
    zh: "新加坡",
  },
  {
    id: "las-vegas",
    en: "Las Vegas",
    zh: "拉斯维加斯",
  },
  {
    id: "shanghai",
    en: "Shanghai",
    zh: "上海",
  },
];
