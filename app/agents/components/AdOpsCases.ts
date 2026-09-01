export type MarketMode = "china" | "overseas" | "global";

export type Scenario = {
  id: string;
  label: string;
  marketMode: MarketMode;
  region: string;
  countries: string;
  language: string;
  currency: string;
  timezone: string;
  product: string;
  objective: string;
  budget: string;
  goal: string;
  duration: string;
  price: string;
  targetCost: string;
  audience: string;
  platforms: string[];
};

export type CreativePlan = {
  type: string;
  title: string;
  copy: string;
  format: string;
  cta: string;
  platforms: string;
  prompt: string;
  tool: string;
};

export type CaseAnomaly = {
  level: "warning" | "danger" | "success";
  source: string;
  title: string;
  detail: string;
  action: string;
};

export type CasePlan = {
  strategyTitle: string;
  strategy: string;
  audienceStrategy: string;
  diagnostic: string;
  weights: Record<string, number>;
  roles: Record<string, string>;
  unitLabel: string;
  unitCosts: Record<string, number>;
  forecastLabel: string;
  primaryKpiLabel: string;
  primaryKpiValue: string;
  primaryKpiTarget: string;
  confidence: number;
  goalLabel: string;
  goalSuffix: string;
  valueLabel: string;
  localizationRule: string;
  countrySplit: string;
  phases: string[];
  audienceTiers: string[];
  creatives: CreativePlan[];
  boundaryTitle: string;
  rules: string[];
  anomalies: CaseAnomaly[];
  monitorItems: Array<[string, string]>;
};

export const SCENARIOS: Scenario[] = [
  { id: "sleep", label: "中国·课程获客", marketMode: "china", region: "中国大陆", countries: "中国大陆", language: "简体中文", currency: "CNY", timezone: "Asia/Shanghai", product: "年轻职场人睡眠改善训练营", objective: "付费转化", budget: "50000", goal: "3.0", duration: "14", price: "699", targetCost: "110", audience: "25—35岁，一二线城市，长期晚睡、白天疲惫的年轻职场人", platforms: ["小红书", "抖音", "百度"] },
  { id: "coffee", label: "中国·新品上市", marketMode: "china", region: "中国大陆", countries: "中国大陆", language: "简体中文", currency: "CNY", timezone: "Asia/Shanghai", product: "低因冷萃咖啡新品", objective: "曝光与首购", budget: "200000", goal: "2.4", duration: "21", price: "89", targetCost: "32", audience: "20—34岁，关注控糖、效率与轻负担饮食的城市白领", platforms: ["小红书", "抖音", "腾讯广告"] },
  { id: "us-outdoor", label: "美国·跨境电商", marketMode: "overseas", region: "北美", countries: "美国、加拿大", language: "English", currency: "USD", timezone: "America/New_York", product: "Ultralight Hiking Backpack", objective: "商品成交", budget: "18000", goal: "3.5", duration: "21", price: "129", targetCost: "38", audience: "Weekend hikers, backpackers and outdoor enthusiasts aged 23–40", platforms: ["Google Ads", "Meta Ads", "TikTok Ads", "Amazon Ads"] },
  { id: "eu-home", label: "欧洲·家居品牌", marketMode: "overseas", region: "欧洲", countries: "德国、法国", language: "Deutsch / Français", currency: "EUR", timezone: "Europe/Berlin", product: "Modular Sustainable Home Storage", objective: "品牌曝光", budget: "24000", goal: "2.8", duration: "28", price: "159", targetCost: "11", audience: "Urban renters and first-home buyers aged 25–44 who value sustainable design", platforms: ["Meta Ads", "Google Ads", "Pinterest Ads"] },
  { id: "sea-app", label: "东南亚·App拉新", marketMode: "overseas", region: "东南亚", countries: "新加坡、马来西亚、泰国", language: "English / Thai", currency: "USD", timezone: "Asia/Singapore", product: "AI Travel Planning App", objective: "App拉新", budget: "30000", goal: "25", duration: "30", price: "19", targetCost: "6", audience: "Mobile-first travelers aged 18–34 planning regional independent trips", platforms: ["TikTok Ads", "Meta Ads", "Google Ads"] },
  { id: "global-saas", label: "全球·SaaS线索", marketMode: "global", region: "全球市场", countries: "美国、英国、德国、新加坡", language: "English / Deutsch", currency: "USD", timezone: "UTC", product: "Enterprise Travel Spend Analytics SaaS", objective: "有效销售线索", budget: "80000", goal: "18", duration: "45", price: "19999", targetCost: "420", audience: "Finance, procurement and travel decision-makers at enterprises with 1,000+ employees", platforms: ["LinkedIn Ads", "Google Ads", "Microsoft Ads"] },
];

export const PLATFORM_GROUPS: Record<MarketMode, string[]> = {
  china: ["小红书", "抖音", "腾讯广告", "百度", "快手", "哔哩哔哩"],
  overseas: ["Google Ads", "Meta Ads", "TikTok Ads", "Amazon Ads", "LinkedIn Ads", "Microsoft Ads", "Pinterest Ads"],
  global: ["Google Ads", "Meta Ads", "TikTok Ads", "Amazon Ads", "LinkedIn Ads", "Microsoft Ads", "Pinterest Ads", "小红书", "抖音"],
};

export const PLATFORM_META: Record<string, { role: string; color: string }> = {
  小红书: { role: "内容种草与搜索承接", color: "#a78bfa" },
  抖音: { role: "短视频触达与放量", color: "#38bdf8" },
  腾讯广告: { role: "社交触达与再营销", color: "#34d399" },
  百度: { role: "高意向搜索转化", color: "#fbbf24" },
  快手: { role: "下沉人群内容触达", color: "#fb923c" },
  哔哩哔哩: { role: "深度内容建立认知", color: "#22d3ee" },
  "Google Ads": { role: "搜索、购物与YouTube承接", color: "#4285f4" },
  "Meta Ads": { role: "兴趣发现与再营销", color: "#60a5fa" },
  "TikTok Ads": { role: "短视频发现与增长", color: "#f472b6" },
  "Amazon Ads": { role: "站内商品搜索与成交", color: "#f59e0b" },
  "LinkedIn Ads": { role: "B2B决策者与ABM线索", color: "#38bdf8" },
  "Microsoft Ads": { role: "搜索补量与B2B触达", color: "#34d399" },
  "Pinterest Ads": { role: "生活方式发现与种草", color: "#fb7185" },
};

export const CASE_PLANS: Record<string, CasePlan> = {
  sleep: {
    strategyTitle: "内容信任到付费转化",
    strategy: "小红书建立睡眠问题认知与信任，抖音用真人短视频扩大有效触达，百度承接主动搜索；前三天验证素材，第四天起按报名成本放量。",
    audienceStrategy: "核心层：长期晚睡的25—35岁职场人；拓展层：关注情绪、效率与健康管理人群；再营销层：收藏笔记或访问报名页但未购买的人群。",
    diagnostic: "重点诊断内容点击到报名页、报名页到支付的两段转化，避免把高互动误判为有效获客。",
    weights: { 小红书: 42, 抖音: 35, 百度: 23 },
    roles: { 小红书: "痛点教育 + 口碑种草", 抖音: "真人短视频获客", 百度: "睡眠改善搜索承接" },
    unitLabel: "CPA", unitCosts: { 小红书: 105, 抖音: 126, 百度: 98 }, forecastLabel: "预计付费学员",
    primaryKpiLabel: "预测ROAS", primaryKpiValue: "3.2x", primaryKpiTarget: "目标3.0x", confidence: 89,
    goalLabel: "目标ROAS（倍）", goalSuffix: "x", valueLabel: "课程客单价",
    localizationRule: "使用真实职场睡眠场景，不作医疗功效承诺；每个方向制作3个开头变体。",
    countrySplit: "中国大陆统一账户 · 一二线城市单独观察",
    phases: ["探索期 20%", "验证期 30%", "放量期 50%"],
    audienceTiers: ["核心职场人群", "内容互动拓展人群", "搜索高意向人群"],
    creatives: [
      { type: "痛点共鸣型", title: "明明很困，为什么还是不肯睡？", copy: "从夜间补偿心理切入，不用自律焦虑制造恐慌。", format: "真人情绪短视频 · 15秒", cta: "领取7天睡眠记录表", platforms: "小红书 / 抖音", prompt: "Young Chinese office worker awake beside a dark bedroom window, restrained fatigue, phone face down, indigo moonlight, authentic lifestyle advertising frame, 9:16, no text", tool: "Midjourney · V8.2" },
      { type: "过程证明型", title: "第一周先记录，不逼自己早睡", copy: "展示记录方法与阶段变化，让用户理解课程方法而不是神奇承诺。", format: "手账图文轮播 · 6页", cta: "查看训练营方法", platforms: "小红书", prompt: "Editorial sleep journal beside a bed, warm lamp and indigo shadows, clean seven-day tracking cards, tactile paper texture, 3:4, generous space, no text", tool: "Recraft · V4" },
      { type: "搜索承接型", title: "睡眠改善训练营适合什么人？", copy: "回答适用人群、训练周期、课程边界和常见疑问。", format: "讲师口播 + 信息卡 · 25秒", cta: "查看课程详情", platforms: "百度 / 抖音", prompt: "Calm Chinese sleep coach speaking in a warm minimal studio, four evidence cards around subject, trustworthy educational commercial, 16:9, no text", tool: "Runway · Gen-4.5" },
    ],
    boundaryTitle: "国内健康内容执行边界",
    rules: ["不得承诺治疗失眠或替代医疗建议", "报名、支付和退款数据统一回传", "素材放量前至少积累20个有效转化", "预算单日增幅不超过20%", "所有出价和上线动作保留人工批准"],
    anomalies: [
      { level: "warning", source: "小红书 · 共鸣素材02", title: "收藏高但报名弱", detail: "收藏率8.4%，报名页到达率仅1.2%，低于2.0%阈值", action: "在正文中提前课程方法与领取入口，继续观察48小时" },
      { level: "danger", source: "抖音 · 职场人群组", title: "报名成本超标", detail: "近24小时CPA ¥146，高于目标¥110的133%", action: "暂停低完播素材，预算下调15%，提交Human Review" },
      { level: "warning", source: "百度 · 睡眠改善词包", title: "高点击低支付", detail: "点击率6.1%，支付转化率0.8%，广告承诺与页面信息不一致", action: "对齐课程边界、价格和适用人群" },
      { level: "success", source: "小红书 · 记录方法组", title: "具备小幅放量条件", detail: "连续3天CPA ¥96，付费率稳定且退款信号正常", action: "建议预算每日增加15%，连续观察3天" },
    ],
    monitorItems: [["监控频率", "每小时"], ["核心成本", "付费CPA"], ["质量指标", "付费率"], ["归因窗口", "7天点击"], ["统一时区", "Asia/Shanghai"], ["自动操作", "关闭"]],
  },
  coffee: {
    strategyTitle: "新品认知与首购双目标",
    strategy: "小红书负责口味与低因场景教育，抖音制造冷萃饮用时刻和规模触达，腾讯广告召回访问过商品页的人群；同步评估曝光质量与首购成本。",
    audienceStrategy: "核心层：20—34岁城市白领与咖啡爱好者；场景层：下午提神、控因、居家办公；再营销层：视频深度观看、加购和领券未购买用户。",
    diagnostic: "曝光阶段看CPM、频次和视频完播，转化阶段看加购率、首购CPA和新客ROAS，避免只用互动量评价新品。",
    weights: { 小红书: 38, 抖音: 37, 腾讯广告: 25 },
    roles: { 小红书: "风味教育 + 生活方式种草", 抖音: "新品场景规模触达", 腾讯广告: "领券人群与加购再营销" },
    unitLabel: "首购CPA", unitCosts: { 小红书: 30, 抖音: 36, 腾讯广告: 33 }, forecastLabel: "预计新客首购",
    primaryKpiLabel: "预测首购CPA", primaryKpiValue: "¥32", primaryKpiTarget: "目标¥32", confidence: 86,
    goalLabel: "目标首购ROAS（倍）", goalSuffix: "x", valueLabel: "产品客单价",
    localizationRule: "突出低因、风味和饮用时段，不暗示保健功效；同一卖点分别制作静物、真人和UGC版本。",
    countrySplit: "中国大陆统一账户 · 一线/新一线分组",
    phases: ["上市预热 25%", "首购验证 35%", "新客放量 40%"],
    audienceTiers: ["咖啡兴趣人群", "下午提神场景人群", "加购与领券再营销"],
    creatives: [
      { type: "场景切入型", title: "下午4点，也能轻松喝的冷萃", copy: "聚焦低因饮用时段，以轻负担替代健康功效暗示。", format: "办公室生活方式短视频 · 12秒", cta: "领取新品尝鲜券", platforms: "抖音 / 腾讯广告", prompt: "Young Chinese creative professional enjoying a clear bottle of low-caffeine cold brew at 4 PM in a modern office, soft afternoon sunlight, refreshing amber coffee, premium lifestyle commercial, 9:16, no text", tool: "Midjourney · V8.2" },
      { type: "风味证明型", title: "低因，不等于没有风味", copy: "用咖啡液、冰块、香气层次和烘焙信息建立产品证据。", format: "微距产品片 · 15秒", cta: "查看风味说明", platforms: "小红书 / 抖音", prompt: "Premium macro product photography of low-caffeine cold brew pouring over clear ice, rich amber layers, roasted coffee beans, condensation, warm brown and cream palette, clean studio, 3:4, no text", tool: "Runway · Gen-4.5" },
      { type: "真实尝鲜型", title: "办公室一周冷萃搭配实测", copy: "不同工作日场景展示口味、便携性和饮用反馈。", format: "UGC日记轮播 · 5页", cta: "首单立减", platforms: "小红书 / 腾讯广告", prompt: "Five authentic Chinese office cold brew moments across a work week, desk, commute and meeting scenes, consistent product bottle, natural mobile photography, 3:4, no text", tool: "Higgsfield · Soul 2.0" },
    ],
    boundaryTitle: "新品食品广告执行边界",
    rules: ["低因卖点使用可验证的产品信息", "曝光与首购采用两套指标看板", "同一人群频次超过4次时降频", "首购放量前检查库存与履约能力", "优惠、价格和上线动作人工确认"],
    anomalies: [
      { level: "warning", source: "小红书 · 风味证明组", title: "曝光有效但搜索弱", detail: "笔记点击率5.8%，品牌搜索提升仅3%，低于8%阈值", action: "封面增加品牌与低因品类词，保留产品视觉" },
      { level: "danger", source: "抖音 · 下午场景组", title: "频次过高", detail: "核心人群7日频次5.2，完播率由31%降至18%", action: "扩展场景人群并替换前3秒开头" },
      { level: "warning", source: "腾讯广告 · 领券再营销", title: "领券未购买", detail: "领券率14.6%，券后购买率仅2.1%", action: "检查商品页价格、运费和库存信息" },
      { level: "success", source: "小红书 · UGC实测组", title: "新客质量稳定", detail: "首购CPA ¥28，新客ROAS连续3天高于2.7", action: "建议预算增加15%，同步检查履约" },
    ],
    monitorItems: [["监控频率", "每2小时"], ["曝光指标", "CPM/频次"], ["转化指标", "首购CPA"], ["质量指标", "新客ROAS"], ["统一时区", "Asia/Shanghai"], ["自动操作", "关闭"]],
  },
  "us-outdoor": {
    strategyTitle: "内容发现到站内成交",
    strategy: "Meta和TikTok用周末徒步场景发现需求，Google Shopping承接产品比较，Amazon Ads捕获站内购买意图；美国与加拿大分账户观察物流和转化差异。",
    audienceStrategy: "核心层：23—40岁周末徒步和轻量化背包用户；拓展层：露营、越野跑与户外旅行；再营销层：观看测评、访问PDP或加购未购买用户。",
    diagnostic: "统一查看CTR、PDP浏览、加购、结账、购买和退款，按美国/加拿大分别核算落地成本与ROAS。",
    weights: { "Google Ads": 30, "Meta Ads": 25, "TikTok Ads": 20, "Amazon Ads": 25 },
    roles: { "Google Ads": "Shopping + 高意向搜索", "Meta Ads": "场景发现 + 动态再营销", "TikTok Ads": "Creator测评与演示", "Amazon Ads": "站内竞品词与商品成交" },
    unitLabel: "CPA", unitCosts: { "Google Ads": 40, "Meta Ads": 36, "TikTok Ads": 41, "Amazon Ads": 29 }, forecastLabel: "预计订单",
    primaryKpiLabel: "预测ROAS", primaryKpiValue: "3.8x", primaryKpiTarget: "目标3.5x", confidence: 88,
    goalLabel: "目标ROAS（倍）", goalSuffix: "x", valueLabel: "产品客单价",
    localizationRule: "美国突出trail与快速配送，加拿大同步展示本地运费；素材使用真实装载、重量和背负证明。",
    countrySplit: "美国 72% · 加拿大 28%",
    phases: ["素材测试 25%", "购物验证 30%", "成交放量 45%"],
    audienceTiers: ["Weekend hikers", "Lightweight gear explorers", "PDP/Cart remarketing"],
    creatives: [
      { type: "Problem-led", title: "Built for the trail, not the baggage carousel", copy: "Start with the weekend trail use case and show one measurable product proof point.", format: "Creator-style vertical video · 15s", cta: "See the trail setup", platforms: "Meta / TikTok", prompt: "Authentic North American weekend hiker packing an ultralight backpack at a forest trailhead, natural morning light, documentary commercial style, product clearly visible, 9:16, no text", tool: "Midjourney · V8.2" },
      { type: "Product proof", title: "See the weight. Test the fit. Compare the carry.", copy: "Show pack weight, torso adjustment and compartment access for high-intent shoppers.", format: "Product demo + comparison · 20s", cta: "Compare specifications", platforms: "Google / Amazon", prompt: "Studio product demonstration of an ultralight hiking backpack, hands showing weight, fit and compartments, clean neutral background, premium ecommerce video frame, 16:9, no text", tool: "Runway · Gen-4.5" },
      { type: "Localized proof", title: "The pack weekend hikers keep reaching for", copy: "Use U.S. and Canadian creators, trail conditions and delivery proof instead of one global edit.", format: "UGC review variants · 2 markets", cta: "Shop the backpack", platforms: "Meta / TikTok / Amazon", prompt: "Two authentic outdoor creators using the same ultralight backpack on Pacific Northwest and Canadian Rocky trails, consistent product identity, mobile UGC aesthetic, 9:16, no text", tool: "Higgsfield · Soul 2.0" },
    ],
    boundaryTitle: "北美电商执行边界",
    rules: ["美国与加拿大预算、物流和税费分别核算", "商品参数与重量声明必须可验证", "购买、退款和取消订单统一回传", "至少20个购买后再扩大相似人群", "预算和出价调整保留人工批准"],
    anomalies: [
      { level: "warning", source: "Meta · Canada prospecting", title: "点击正常但结账流失", detail: "CTR 2.9%，结账完成率仅31%，低于45%阈值", action: "检查加拿大运费、税费和配送承诺" },
      { level: "danger", source: "TikTok · Creator hook 03", title: "前三秒流失", detail: "3秒留存率19%，低于同组均值12个百分点", action: "更换为重量实测开头，暂停原素材" },
      { level: "warning", source: "Google Shopping · Generic", title: "搜索成本升高", detail: "近3天CPA $51，高于目标$38的134%", action: "收紧搜索词并提高高毛利SKU权重" },
      { level: "success", source: "Amazon · Competitor terms", title: "站内成交稳定", detail: "ROAS 4.2x，退款率低于账户均值", action: "建议日预算增加15%，观察库存" },
    ],
    monitorItems: [["监控频率", "每小时"], ["核心指标", "ROAS/CPA"], ["漏斗指标", "Cart/Checkout"], ["质量指标", "退款率"], ["统一时区", "America/New_York"], ["自动操作", "关闭"]],
  },
  "eu-home": {
    strategyTitle: "可持续家居品牌认知",
    strategy: "Pinterest与Meta用小户型改造场景建立品牌认知，Google承接模块化收纳搜索；德国和法国分语言、分落地页，重点优化有效触达与品牌搜索提升。",
    audienceStrategy: "德国侧重功能、耐用与材料证明，法国侧重空间美感与组合自由；核心覆盖城市租客和首次购房者，再营销访问产品系列页的人群。",
    diagnostic: "以CPM、有效触达、频次、视频完成率和品牌搜索提升为主，不用购买CPA替代品牌曝光目标。",
    weights: { "Meta Ads": 40, "Google Ads": 35, "Pinterest Ads": 25 },
    roles: { "Meta Ads": "德法场景视频与品牌触达", "Google Ads": "模块化收纳搜索承接", "Pinterest Ads": "家居灵感与空间改造收藏" },
    unitLabel: "CPM", unitCosts: { "Meta Ads": 10, "Google Ads": 12, "Pinterest Ads": 9 }, forecastLabel: "预计有效触达",
    primaryKpiLabel: "预测有效触达", primaryKpiValue: "760K", primaryKpiTarget: "目标频次2.8", confidence: 83,
    goalLabel: "目标频次", goalSuffix: "", valueLabel: "产品平均价格",
    localizationRule: "德语强调结构、材料与耐用性，法语强调空间、设计与生活方式；不直接翻译同一条广告。",
    countrySplit: "德国 58% · 法国 42%",
    phases: ["认知探索 35%", "有效触达 40%", "搜索提升 25%"],
    audienceTiers: ["Urban renters", "First-home design seekers", "Site visitors / engagers"],
    creatives: [
      { type: "Small-space transformation", title: "Mehr Raum. Weniger Unordnung.", copy: "German variant: show modular function, measurable dimensions and durable assembly.", format: "Before/after vertical video · 15s", cta: "System entdecken", platforms: "Meta / Pinterest", prompt: "Before and after transformation of a compact Berlin apartment using modular sustainable storage, precise functional styling, natural oak, warm daylight, premium European interior campaign, 9:16, no text", tool: "Runway · Gen-4.5" },
      { type: "Design freedom", title: "Un rangement qui évolue avec vous", copy: "French variant: lead with flexible composition, calm interiors and long-term design value.", format: "Editorial carousel · 6 frames", cta: "Découvrir la collection", platforms: "Meta / Pinterest", prompt: "Elegant compact Paris apartment with reconfigurable modular storage, soft limestone and natural wood, sophisticated French editorial interior photography, adaptable layouts, 3:4, no text", tool: "Midjourney · V8.2" },
      { type: "Material proof", title: "Designed to move. Built to last.", copy: "Explain certified materials, replaceable modules and assembly without vague sustainability claims.", format: "Material detail + assembly · 20s", cta: "See materials and dimensions", platforms: "Google / Meta", prompt: "Close-up product demonstration of modular home storage joinery, certified wood texture, replaceable components and tool-assisted assembly, clean European studio, 16:9, no text", tool: "Recraft · V4" },
    ],
    boundaryTitle: "欧洲品牌传播执行边界",
    rules: ["德国和法国使用独立语言与落地页", "可持续声明必须对应材料证明", "以CPM、触达和频次评价品牌阶段", "频次超过3.5时优先轮换素材", "受众、预算和上线动作人工确认"],
    anomalies: [
      { level: "warning", source: "Meta · Germany video", title: "频次接近上限", detail: "7日频次3.3，目标区间2.4—3.2", action: "扩大相似受众并轮换材料证明素材" },
      { level: "danger", source: "Google · France search", title: "语言落地页错配", detail: "法语搜索组有18%流量进入德语页面", action: "立即修正最终URL与语言路由，提交复核" },
      { level: "warning", source: "Pinterest · Inspiration", title: "收藏高但品牌弱", detail: "保存率6.9%，品牌搜索提升仅2.4%", action: "加强产品识别和系列名称露出" },
      { level: "success", source: "Meta · France carousel", title: "有效触达达标", detail: "CPM €9.4，视频完成率高于基准21%", action: "保持预算，扩展同风格空间场景" },
    ],
    monitorItems: [["监控频率", "每4小时"], ["成本指标", "CPM"], ["覆盖指标", "Reach/Frequency"], ["品牌指标", "Search lift"], ["统一时区", "Europe/Berlin"], ["自动操作", "关闭"]],
  },
  "sea-app": {
    strategyTitle: "安装到留存的增长漏斗",
    strategy: "TikTok制造区域旅行灵感，Meta覆盖多语言兴趣人群，Google App Campaign承接主动需求；新加坡、马来西亚和泰国分别观察安装、激活和D7留存。",
    audienceStrategy: "18—34岁移动优先的自由行用户；按周末跨境游、行程焦虑和价格比较场景分层，排除已安装用户并对未完成首个行程的人群再营销。",
    diagnostic: "从CPI延伸到激活率、首个行程创建率和D1/D7留存，避免用低价安装掩盖低质量用户。",
    weights: { "TikTok Ads": 38, "Meta Ads": 34, "Google Ads": 28 },
    roles: { "TikTok Ads": "旅行灵感与Creator演示", "Meta Ads": "多语言兴趣获客与再营销", "Google Ads": "App Campaign高意向安装" },
    unitLabel: "CPI", unitCosts: { "TikTok Ads": 6.2, "Meta Ads": 7, "Google Ads": 8.5 }, forecastLabel: "预计有效安装",
    primaryKpiLabel: "预测CPI", primaryKpiValue: "$6.9", primaryKpiTarget: "目标$6", confidence: 85,
    goalLabel: "目标D7留存率（%）", goalSuffix: "%", valueLabel: "订阅月价",
    localizationRule: "新马使用英语版本，泰国使用泰语Creator和本地目的地；所有素材展示真实App流程。",
    countrySplit: "新加坡 28% · 马来西亚 32% · 泰国 40%",
    phases: ["安装测试 30%", "激活验证 30%", "留存放量 40%"],
    audienceTiers: ["Weekend regional travelers", "Planning-friction audiences", "Installed but inactive users"],
    creatives: [
      { type: "Planning friction", title: "Plan less. Go further.", copy: "Turn scattered tabs, maps and notes into one regional itinerary in under a minute.", format: "Screen + creator demo · 15s", cta: "Create your first trip", platforms: "TikTok / Meta", prompt: "Young Southeast Asian traveler planning a weekend trip on a smartphone, clean AI itinerary interface visible, airport cafe, natural mobile creator aesthetic, 9:16, no text", tool: "Higgsfield · Soul 2.0" },
      { type: "Thai local route", title: "ทริปสุดสัปดาห์ วางแผนจบในที่เดียว", copy: "Thai creator builds a Bangkok-to-Chiang Mai weekend route with local transport and food stops.", format: "Thai creator walkthrough · 20s", cta: "เริ่มวางแผนทริป", platforms: "TikTok / Meta Thailand", prompt: "Authentic Thai travel creator demonstrating an AI trip planning app for Bangkok to Chiang Mai, local train, street food and temple route cards, energetic UGC, 9:16, no text", tool: "Runway · Gen-4.5" },
      { type: "Product proof", title: "Flights, stays and routes—one editable plan", copy: "Show itinerary generation, collaborative edits and map sequencing without abstract AI claims.", format: "App UI product film · 18s", cta: "Install and build a trip", platforms: "Google App Campaign / Meta", prompt: "Premium mobile app product demo showing editable travel itinerary, flight, hotel and map route cards, Southeast Asia destinations, clean dark interface, 16:9, no text", tool: "Recraft · V4" },
    ],
    boundaryTitle: "东南亚App增长执行边界",
    rules: ["三国预算、语言和商店页分别配置", "安装与激活事件必须正确回传", "CPI放量同时满足D7留存阈值", "已安装用户从获客计划中排除", "预算和商店上线动作人工批准"],
    anomalies: [
      { level: "warning", source: "TikTok · Thailand creator", title: "安装便宜但激活偏低", detail: "CPI $5.4，首个行程创建率仅21%，低于30%阈值", action: "素材增加真实创建流程，检查泰语新手引导" },
      { level: "danger", source: "Meta · Malaysia broad", title: "D7留存下降", detail: "D7留存从27%降至16%，连续3个批次低于目标", action: "停止扩量并拆分来源、设备和版本诊断" },
      { level: "warning", source: "Google App · Singapore", title: "高意向词成本上升", detail: "CPI $9.6，高于目标$6的160%", action: "调整资产组合并检查商店页转化率" },
      { level: "success", source: "TikTok · Weekend route", title: "安装与留存双达标", detail: "CPI $5.8，D7留存29%，首个行程创建率38%", action: "建议预算每日增加15%，保留质量监控" },
    ],
    monitorItems: [["监控频率", "每小时"], ["获客指标", "CPI"], ["激活指标", "First trip"], ["质量指标", "D1/D7"], ["统一时区", "Asia/Singapore"], ["自动操作", "关闭"]],
  },
  "global-saas": {
    strategyTitle: "ABM线索到销售商机",
    strategy: "LinkedIn锁定财务、采购和差旅决策者，Google与Microsoft承接企业差旅成本分析需求；按国家、企业规模和角色建立ABM分层，评价MQL与SQL而不是表单数量。",
    audienceStrategy: "Tier 1：1,000人以上目标企业名单；Tier 2：财务、采购、差旅管理负责人；再营销：白皮书下载、产品页访问和Demo未完成预约人群。",
    diagnostic: "统一CPL、MQL率、SQL率、Demo到会率和Pipeline Value，屏蔽个人邮箱与低质量职位，按市场回传销售状态。",
    weights: { "LinkedIn Ads": 48, "Google Ads": 37, "Microsoft Ads": 15 },
    roles: { "LinkedIn Ads": "ABM账户与决策者触达", "Google Ads": "高意向解决方案搜索", "Microsoft Ads": "B2B搜索补量与企业设备覆盖" },
    unitLabel: "CPL", unitCosts: { "LinkedIn Ads": 430, "Google Ads": 380, "Microsoft Ads": 400 }, forecastLabel: "预计有效线索",
    primaryKpiLabel: "预测CPL", primaryKpiValue: "$405", primaryKpiTarget: "目标$420", confidence: 87,
    goalLabel: "目标MQL率（%）", goalSuffix: "%", valueLabel: "年合同金额",
    localizationRule: "英语市场强调预算透明和采购效率，德国市场补充数据治理与合规证明；素材按角色和账户层级改写。",
    countrySplit: "美国 45% · 英国 22% · 德国 23% · 新加坡 10%",
    phases: ["账户触达 25%", "内容获客 30%", "Demo转化 45%"],
    audienceTiers: ["Tier-1 named accounts", "Finance / Procurement roles", "Content and demo remarketing"],
    creatives: [
      { type: "CFO problem-led", title: "Where did travel spend actually go?", copy: "Turn fragmented bookings, cards and reimbursements into one decision-ready spend view.", format: "Executive motion graphic · 20s", cta: "Get the benchmark report", platforms: "LinkedIn / Microsoft", prompt: "Enterprise CFO reviewing fragmented travel spend becoming a clear analytics dashboard, premium B2B technology campaign, navy and violet, realistic office, 16:9, no text", tool: "Runway · Gen-4.5" },
      { type: "Benchmark proof", title: "See cost, policy and business value in one model", copy: "Use an anonymized benchmark to show how procurement teams find leakage and guide next-year budgets.", format: "Document ad + carousel · 5 frames", cta: "Download the benchmark", platforms: "LinkedIn", prompt: "Premium B2B report mockup with travel spend benchmarks, policy compliance and budget planning charts, clean enterprise editorial design, navy white violet, 4:5, no text", tool: "Recraft · V4" },
      { type: "Product demonstration", title: "From transaction to decision in three steps", copy: "Show data integration, anomaly diagnosis and budget recommendation for high-intent search visitors.", format: "UI walkthrough · 30s", cta: "Book a tailored demo", platforms: "Google / LinkedIn", prompt: "Enterprise travel spend analytics SaaS interface demonstration, data connectors, anomaly diagnosis and budget recommendation panels, premium dark dashboard, 16:9, no text", tool: "Higgsfield · Soul 2.0" },
    ],
    boundaryTitle: "全球B2B线索执行边界",
    rules: ["四个市场使用独立预算和销售回传", "个人邮箱和非目标职位不计入有效线索", "MQL、SQL与商机阶段统一定义", "德国素材增加数据治理与合规证明", "ABM名单、预算和上线动作人工批准"],
    anomalies: [
      { level: "warning", source: "LinkedIn · Procurement directors", title: "表单量正常但MQL偏低", detail: "CPL $392，MQL率12%，低于18%目标", action: "收紧企业规模与职级，增加工作邮箱校验" },
      { level: "danger", source: "Google · Travel analytics", title: "无效搜索词消耗", detail: "22%点击来自个人旅行规划意图，消耗$3,180", action: "新增否定词并拆分企业解决方案词组" },
      { level: "warning", source: "Microsoft · UK", title: "Demo到会率偏低", detail: "Demo预约11个，到会率45%，低于65%阈值", action: "检查确认邮件、时区和预约前资格筛选" },
      { level: "success", source: "LinkedIn · Tier-1 ABM", title: "SQL质量达标", detail: "MQL率24%，SQL率38%，已产生3个目标账户商机", action: "建议扩大同类账户名单，预算增加10%" },
    ],
    monitorItems: [["监控频率", "每日"], ["获客指标", "CPL"], ["质量指标", "MQL/SQL"], ["业务指标", "Pipeline"], ["统一时区", "UTC"], ["自动操作", "关闭"]],
  },
};
