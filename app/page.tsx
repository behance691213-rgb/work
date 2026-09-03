"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Bot,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileCode2,
  Mail,
  Menu,
  MessageCircleMore,
  Network,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const navItems = [
  { label: "关于我", href: "#about" },
  { label: "项目案例", href: "#projects" },
  { label: "Agent实验室", href: "#agent" },
  { label: "我的思考", href: "#thinking" },
  { label: "合作咨询", href: "#services" },
];

const aboutStats = [
  { value: "6年", label: "B端产品经验" },
  { value: "18亿+", label: "年交易规模" },
  { value: "70%", label: "流程自动化率提升" },
  { value: "99.8%", label: "数据迁移准确率" },
];

const aboutTags = ["Agent设计", "复杂业务建模", "数据与规则系统", "Demo验证"];

const projects = [
  {
    number: "01",
    status: "交互原型 · 可在线体验",
    category: "内容生成 / 工作流编排 / 小红书",
    title: "小红书笔记生成 Agent",
    company: "个人独立项目",
    time: "2026.08 — 进行中",
    role: "产品设计 / Agent构建",
    summary:
      "面向小红书内容创作者，把选题、标题、正文、配图提示、发布时间、话题与复盘建议组织成一条可复用的内容生产工作流。",
    challenge:
      "内容生产不是一次生成文案：Agent 既要理解账号定位、受众和内容目标，也要适配平台表达方式；如果缺少结构约束、事实校验与数据反馈，输出容易同质化，也无法支持持续运营。",
    responsibilities: [
      "定义主题、目标受众、账号定位、表达风格、内容目标与历史数据等输入字段，减少模糊指令带来的随机输出。",
      "设计需求理解、选题拆解、内容生成、视觉提示、发布建议与数据复盘六步工作流，并明确每一步的输入、输出和回退条件。",
      "建立标题、正文、封面文案、配图 Prompt、话题、投票与发布时间的结构化输出模板，支持不同内容类型复用。",
      "将曝光、点击、互动、收藏、关注等数据纳入复盘，生成下一轮选题方向、内容调整建议与 A/B 测试方案。",
    ],
    achievements: ["6步内容工作流", "7类结构化输出", "发布前人工审核", "数据驱动复盘"],
    agent: {
      label: "当前状态 · 模拟数据",
      title: "内容运营 Agent",
      workflow:
        "接收主题、账号定位和运营数据，先判断目标受众与内容目标，再生成标题、正文、视觉提示和发布策略；发布后读取表现数据，形成复盘结论与下一轮选题建议。",
      boundary:
        "品牌表达、事实判断、敏感内容与最终发布由人工确认；Agent 不直接登录账号、不自动发布，也不使用虚构数据替代真实运营结果。",
      validation:
        "通过同一主题的多轮生成与历史笔记回放，评估结构完整率、人工改写率、标题点击意愿、内容一致性和单篇制作耗时。",
    },
    linkLabel: "在线体验 Agent",
    linkHref: `${basePath}/agents/xhs/`,
    color: "project-red",
  },
  {
    number: "02",
    status: "交互原型 · 可在线体验",
    category: "多智能体 / AdTech / 预算优化",
    title: "AdPilot AI 多智能体广告投放与预算优化平台",
    company: "个人独立项目",
    time: "2026.08 — 进行中",
    role: "产品设计 / Agent 技术验证",
    summary:
      "面向广告运营与增长团队，设计从广告简报、策略生成、跨渠道预算分配，到投放监控、异常诊断和优化建议的协作工作流，并保留人工审批与干预机制。",
    challenge:
      "广告策略、受众、预算和效果数据分散在不同环节，自动化建议如果缺少规则边界、审批机制和可观测性，难以安全进入真实投放流程。",
    responsibilities: [
      "定义 Supervisor、Strategy、Audience、Budget、Analytics 五类 Agent 的职责、状态和协作边界。",
      "使用 Next.js 构建交互前端；已完成 DeepSeek API、Cloudflare Worker 密钥托管与 JSON Schema 结构化输出的接入方案，当前在线版使用模拟数据。",
      "设计模拟广告平台适配器、预算规则、人工审批、异常诊断和运行日志，为后续真实 API 接入预留边界。",
      "以工作流完成率、规则违规率、人工介入率、延迟、Token 成本和模拟 ROAS 回测作为验证指标。",
    ],
    achievements: ["5类核心 Agent", "跨渠道模拟投放", "人工审批闭环", "ROI / ROAS 验证方案"],
    agent: {
      label: "当前状态 · 模拟数据",
      title: "多 Agent 广告投放协作",
      workflow:
        "由 Supervisor 编排 Strategy、Audience、Budget 与 Analytics Agent，完成从简报理解、策略生成、受众分析到预算分配和异常诊断的协作流程。",
      boundary:
        "预算上下限、渠道规则与低置信度结果进入规则校验和人工审批；当前 Demo 不连接真实账户，也不直接执行投放。",
      validation:
        "使用模拟数据与历史回放，观察任务完成率、规则违规率、人工介入率、延迟、Token 成本与模拟 ROAS。",
    },
    linkLabel: "在线体验 Agent",
    linkHref: `${basePath}/agents/adpilot/`,
    color: "project-violet",
  },
  {
    number: "03",
    status: "真实业务 · 任职期间交付",
    category: "数据治理 / 规则引擎",
    title: "LIMS 环境检测系统",
    company: "重庆华天云测科技有限公司",
    time: "2024.11 — 2025.05",
    role: "产品经理",
    summary:
      "连接客户需求、检测方法、检项、分瓶、仪器、耗材与报告生成，推动检测业务全流程数字化。",
    challenge:
      "国家、地方与行业标准分散且版本混乱；检项和任务匹配依赖人工；异常发现和处置滞后，影响检测效率、报告时效与数据追溯。",
    responsibilities: [
      "搭建分析方法、分瓶规则、检项能力库等标准化数据资产，并建立分类、版本和调用机制。",
      "设计自动化规则引擎，根据业务条件生成检项、任务与资源配置，支持规则参数化和跨场景复用。",
      "建立异常监控、提示、场景确认与闭环修复机制，覆盖从任务生成到报告签发的关键链路。",
    ],
    achievements: ["流程自动化率 +70%", "报告效率 +50%", "异常覆盖 95%", "处理周期 -50%"],
    agent: {
      label: "规划能力 · 未上线",
      title: "检测配置 Agent",
      workflow:
        "解析客户的自然语言检测需求，召回适用的标准与方法版本，生成检项、分瓶、仪器、耗材与任务配置建议。",
      boundary:
        "知识库与规则引擎负责版本、能力和资源约束校验；非标需求、标准冲突与关键配置交由技术负责人确认。",
      validation:
        "使用历史任务回放，对比匹配准确率、人工修订率、配置耗时与异常遗漏率。",
    },
    linkLabel: "",
    linkHref: "",
    color: "project-lime",
  },
  {
    number: "04",
    status: "真实业务 · 任职期间交付",
    category: "风险模型 / 渠道分润",
    title: "灵工服务与交易风控平台",
    company: "北京惠通智云科技有限公司",
    time: "2021.11 — 2024.02",
    role: "产品经理",
    summary:
      "围绕业务真实性与税务合规，构建规则硬拦截、风险评分、人工审核和多级渠道分润体系。",
    challenge:
      "平台既要支撑交易规模增长，又要识别虚构业务和税务风险；不同税源地规则差异明显，多级渠道点位与结算链路也缺少统一约束。",
    responsibilities: [
      "搭建规则硬拦截、五维评分模型、人工审核兜底的三层风险体系，形成自动放行、抽查和挂起机制。",
      "设计税源地差异化配置层，使行业限制、额度阈值和模型权重可独立配置、审批和留痕。",
      "建立多级渠道分润和逐笔结算模型，固化客户点位、渠道点位与平台利润边界。",
      "完成资金流、合同流、业务流、发票流四流协同，以及百万级历史数据迁移与 CRM 看板重构。",
    ],
    achievements: ["年交易 18亿+", "累计结算 10亿+", "渠道增长 13倍", "迁移准确率 99.8%"],
    agent: {
      label: "规划能力 · 未上线",
      title: "风险审核 Agent",
      workflow:
        "汇总合同流、业务流、资金流与发票流，结合评分模型和相似案例，生成风险等级、证据摘要、触发原因与处置建议。",
      boundary:
        "硬拦截规则继续负责确定性判断；高风险、证据冲突与规则例外场景必须由审核人员最终放行。",
      validation:
        "通过历史案件回放，评估误报率、漏报率、解释一致性、建议采纳率与单笔审核时长。",
    },
    linkLabel: "",
    linkHref: "",
    color: "project-blue",
  },
  {
    number: "05",
    status: "真实业务 · 任职期间交付",
    category: "用工合规 / 三端协同",
    title: "企业用工全生命周期平台",
    company: "重庆新科讯人力资源信息咨询有限公司",
    time: "2020.10 — 2021.11",
    role: "产品经理",
    summary:
      "把法规文本、专家经验和人工台账中的判断，转化为覆盖员工全生命周期的规则、预警与任务。",
    challenge:
      "67 个风险节点分散在 17 个业务环节，法定时限依赖人工跟踪；HR、托管专员和员工之间操作割裂，风险处置与证据留存缺乏标准。",
    responsibilities: [
      "梳理招聘录用、电子签约、试用期、调岗晋升、工时薪酬、离职结算等七大业务场景。",
      "构建 CRS 风险评分矩阵、双轨时序预警和分类治理模型，将法规与专家经验转化为可执行规则。",
      "设计 Web 运营端、用工托管端、员工小程序三端协同架构，打通任务、预警、文件与状态。",
      "沉淀标准处置步骤和 43 份合规文件模板，支持同类风险快速复用与证据归档。",
    ],
    achievements: ["17个业务环节", "67个风险点", "预警准确率 92%", "处理人效 +40%"],
    agent: {
      label: "规划能力 · 未上线",
      title: "用工合规顾问 Agent",
      workflow:
        "根据员工阶段与业务事件识别风险，匹配法规、内部规则和历史案例，输出触发原因、处置步骤与文书模板。",
      boundary:
        "法定时限和必办事项由规则引擎校验；争议、例外与高影响场景由 HR 或法务确认。",
      validation:
        "使用标准案例集验证风险召回率、建议正确率、人工采纳率与整体处理效率。",
    },
    linkLabel: "",
    linkHref: "",
    color: "project-orange",
  },
];

const services = [
  {
    title: "Agent机会诊断",
    subtitle: "先判断值不值得做",
    text: "判断业务问题是否适合使用 Agent，识别目标用户、决策节点、数据条件与实施边界。",
    outputs: ["业务问题地图", "Agent机会清单", "场景优先级"],
    icon: MessageCircleMore,
  },
  {
    title: "Agent方案设计",
    subtitle: "定义怎样运行",
    text: "定义 Agent 的角色、任务、知识、工具、工作流、规则与人工介入机制。",
    outputs: ["Agent产品蓝图", "工作流程与功能清单", "分阶段规划"],
    icon: Network,
  },
  {
    title: "Demo构建",
    subtitle: "让方案先跑起来",
    text: "使用模拟数据和典型业务场景，构建可以操作、演示和评审的 Agent 原型。",
    outputs: ["交互原型或HTML Demo", "模拟场景数据", "演示脚本"],
    icon: FileCode2,
  },
  {
    title: "验证与落地",
    subtitle: "证明有效并交付",
    text: "从效果、安全、效率、成本与人工介入等维度，验证 Agent 是否真正解决问题。",
    outputs: ["验证指标与测试报告", "优化建议", "开发交接材料"],
    icon: ClipboardCheck,
  },
];

const productThoughts = [
  {
    index: "01",
    topic: "从信息到判断",
    title: "如何分析需求？",
    summary:
      "需求分析不是确认对方想要什么功能，而是从数据、历史和对比中，还原真实发生了什么，以及问题是否值得解决。",
    href: `${basePath}/thinking/analyzing-needs/`,
  },
  {
    index: "02",
    topic: "从判断到定义",
    title: "如何定义需求？",
    summary:
      "需求不是用户说出的功能，也不是一份静态文档，而是一张需要在偏见、因果与变化中持续校准的问题地图。",
    href: `${basePath}/thinking/defining-needs/`,
  },
  {
    index: "03",
    topic: "从提问到任务协议",
    title: "Prompt 提示词应该如何写？",
    summary:
      "Prompt 不是一句更聪明的问题，而是一份明确目标、背景、输入、边界、输出与校验方式的任务协议。",
    href: `${basePath}/thinking/prompt-writing/`,
  },
];

const steps = ["机会诊断", "场景定义", "方案设计", "Demo构建", "指标验证", "落地交付"];

const agentProjects = [
  {
    short: "小红书笔记生成",
    industry: "内容运营 / Creator",
    role: "小红书内容创作者、内容运营",
    problem: "选题、写作、视觉、发布与复盘分散在不同工具和步骤中，单轮生成的文案容易同质化，也难以根据账号定位与真实数据持续迭代。",
    fit: "适合使用工作流型 Agent：任务步骤清晰、输出可以结构化，同时必须保留事实校验、品牌表达和最终发布的人工边界。",
    goal: "把一个内容主题转化为可审核、可发布、可复盘的小红书笔记方案，并用真实表现数据驱动下一轮内容。",
    inputs: ["主题与内容目标", "账号定位与目标受众", "历史笔记与运营数据"],
    tools: ["内容模板与表达规则", "敏感内容检查", "数据复盘指标库"],
    output: "标题、正文、封面文案、配图提示、话题、投票、发布时间与复盘建议",
    human: "事实、品牌表达、敏感内容与最终发布由人工确认；Agent 不直接登录账号或自动发布。",
    validation: "同主题多轮生成 + 历史笔记回放 + 人工评审",
    workflowTitle: "小红书笔记生成 Agent 六步工作流",
    workflowDescription: "从内容主题进入，到发布前审核和发布后复盘；点击节点查看每一步的输入、动作与输出。",
    runLabel: "CONTENT AGENT · RUN 0831",
    agents: [
      {
        step: "01",
        name: "Brief",
        title: "需求解析",
        input: "内容主题、账号定位、受众与目标",
        action: "检查输入完整性，识别内容目标、表达限制与待补信息。",
        output: "内容简报、受众假设与约束清单",
        log: "Brief parsed · audience confirmed",
      },
      {
        step: "02",
        name: "Planner",
        title: "选题策划",
        input: "内容简报、历史表现、账号内容结构",
        action: "拆解不同选题角度，判断用户意图并排列优先级。",
        output: "选题角度、核心观点与内容结构",
        log: "3 angles generated · 1 selected",
      },
      {
        step: "03",
        name: "Writer",
        title: "笔记生成",
        input: "选题角度、表达风格、内容模板",
        action: "生成标题候选、开头钩子、正文、行动引导与备选版本。",
        output: "完整笔记草稿与标题候选",
        log: "Draft complete · 5 titles proposed",
      },
      {
        step: "04",
        name: "Visual",
        title: "视觉提示",
        input: "笔记草稿、封面模板、视觉风格",
        action: "提取视觉重点，生成封面文案、图文分页与配图 Prompt。",
        output: "封面方案、分页结构与配图提示",
        log: "Cover copy ready · 6 frames planned",
      },
      {
        step: "05",
        name: "Publisher",
        title: "发布策略",
        input: "内容类型、受众活跃时间、运营目标",
        action: "组合话题、投票和发布时间，并定义可测试的标题变量。",
        output: "发布清单与 A/B 测试建议",
        log: "Publish window set · 2 variants ready",
      },
      {
        step: "06",
        name: "Review",
        title: "审核与复盘",
        input: "待发布内容、审核规则、发布后表现数据",
        action: "发布前检查事实与风险，发布后分析曝光、点击、互动、收藏和关注变化。",
        output: "审核结果、复盘结论与下一轮选题建议",
        log: "Awaiting human approval · no auto publish",
      },
    ],
    metrics: [
      { label: "结构完整率", target: "100%", note: "目标值" },
      { label: "人工改写率", target: "≤ 30%", note: "目标值" },
      { label: "风格一致性", target: "≥ 90%", note: "人工评审" },
      { label: "单篇生成耗时", target: "≤ 15s", note: "目标值" },
      { label: "复盘字段覆盖", target: "100%", note: "数据输入" },
      { label: "运行可追溯", target: "100%", note: "日志覆盖" },
    ],
  },
  {
    short: "AdPilot 广告投放",
    industry: "AdTech / 增长",
    role: "广告运营、增长负责人",
    problem: "策略、受众、预算与效果数据彼此割裂，跨渠道预算分配依赖个人经验，异常发生后难以及时解释和调整。",
    fit: "适合使用多 Agent：任务可拆分、过程需要协作，同时存在明确的预算规则和人工审批边界。",
    goal: "在投放目标、预算和业务规则约束内，生成可解释的跨渠道策略与预算建议。",
    inputs: ["广告简报与目标", "历史渠道表现", "预算、受众与素材约束"],
    tools: ["广告知识库", "预算规则引擎", "模拟平台适配器"],
    output: "策略建议、受众方案、渠道预算表、异常原因与优化动作",
    human: "预算调整、规则冲突和低置信度建议必须由人工审批。",
    validation: "历史数据离线回放 + 模拟投放 + 人工评审",
    workflowTitle: "AdPilot 多 Agent 协作路径",
    workflowDescription: "从广告简报到人工审批，查看五类 Agent 如何协作，以及每一步如何被规则和人工约束。",
    runLabel: "SIMULATION · RUN 0828",
    agents: [
      {
        step: "01",
        name: "Supervisor",
        title: "任务拆解与路由",
        input: "广告简报、目标、预算上限",
        action: "检查输入完整性，拆解任务并确定 Agent 执行顺序。",
        output: "执行计划、约束清单与任务状态",
        log: "Brief validated · 5 tasks queued",
      },
      {
        step: "02",
        name: "Strategy",
        title: "策略生成",
        input: "业务目标、产品卖点、历史表现",
        action: "生成渠道策略、核心信息和阶段性投放目标。",
        output: "策略假设与渠道优先级",
        log: "3 strategy hypotheses generated",
      },
      {
        step: "03",
        name: "Audience",
        title: "受众分析",
        input: "策略假设、用户特征、渠道数据",
        action: "构建目标受众分层，识别覆盖重叠与潜在人群。",
        output: "受众包、排除条件与覆盖预估",
        log: "Audience overlap checked · 2 exclusions",
      },
      {
        step: "04",
        name: "Budget",
        title: "预算分配",
        input: "渠道优先级、受众规模、预算规则",
        action: "在上下限和风险约束内生成跨渠道预算方案。",
        output: "预算分配表与调整理由",
        log: "Budget guardrails passed · variance 1.8%",
      },
      {
        step: "05",
        name: "Analytics",
        title: "效果诊断",
        input: "模拟投放数据、目标指标、历史基线",
        action: "识别异常变化，提出归因假设与后续优化动作。",
        output: "异常说明、归因路径与优化建议",
        log: "2 anomalies found · evidence attached",
      },
      {
        step: "06",
        name: "Human Review",
        title: "人工审批",
        input: "策略、预算、风险与置信度信息",
        action: "复核关键判断，批准、修改或退回 Agent 方案。",
        output: "审批结果与可执行版本",
        log: "Awaiting approval · no platform action taken",
      },
    ],
    metrics: [
      { label: "任务完成率", target: "≥ 90%", note: "目标值" },
      { label: "规则违规率", target: "< 2%", note: "目标值" },
      { label: "人工介入率", target: "15–25%", note: "观察区间" },
      { label: "端到端延迟", target: "≤ 10s", note: "目标值" },
      { label: "单任务成本", target: "可追踪", note: "Token / API" },
      { label: "运行可追溯", target: "100%", note: "日志覆盖" },
    ],
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div>
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
    </div>
  );
}

export default function Home() {
  const [activeProject, setActiveProject] = useState(0);
  const [activeAgent, setActiveAgent] = useState(0);
  const selectedProject = agentProjects[activeProject];
  const selectedAgent = selectedProject.agents[activeAgent] ?? selectedProject.agents[0];

  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页">
          <span className="brand-mark">YH</span>
          <span className="brand-name">杨浩 / PRODUCT</span>
        </a>

        <nav className="desktop-nav" aria-label="主要导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <Button asChild className="header-contact">
            <a href="#contact">联系合作 <ArrowDownRight /></a>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button className="mobile-menu" variant="outline" size="icon" aria-label="打开菜单">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="mobile-sheet">
              <SheetHeader>
                <SheetTitle>杨浩 / PRODUCT</SheetTitle>
                <SheetDescription>产品案例、服务与合作</SheetDescription>
              </SheetHeader>
              <nav className="mobile-nav" aria-label="移动端导航">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <a href={item.href}>{item.label}<ChevronRight /></a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <a href="#contact">联系合作<ChevronRight /></a>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <section className="about-section content-section" id="about">
        <div className="section-shell">
          <article className="about-profile-card">
            <div className="about-intro">
              <span className="about-kicker">HI，我是杨浩</span>
              <h2>我不只是设计功能，<br />我在设计 Agent 如何解决业务问题。</h2>
              <p>
                6 年 B 端产品经验。过去围绕需求分析、方案设计、灰度上线和数据迭代推动产品落地；现在更关注如何定义 Agent 的角色、任务、知识、工具、规则与人工边界，并通过 Demo 证明它能解决真实业务问题。
              </p>
              <blockquote>
                一个值得落地的 Agent，至少要回答四个问题：为什么做、替谁做、怎样做、如何证明有效。
              </blockquote>
            </div>

            <div className="about-evidence">
              <span className="eyebrow">ABOUT / 01</span>
              <div className="about-metrics" aria-label="关于我的关键数据">
                {aboutStats.map((item) => (
                  <div className="about-metric" key={item.label}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
              <div className="about-tags" aria-label="核心能力">
                {aboutTags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="projects-section content-section" id="projects">
        <div className="section-shell">
          <SectionHeading
            eyebrow="SELECTED WORK / 02"
            title="五个重点项目，展开看完整判断"
            description="任职项目展示真实业务成果与本人职责；个人独立项目展示正在建设的 Agent 架构、验证方法与技术判断。"
          />
          <div className="project-state-legend" aria-label="项目状态说明">
            <div><span>真实业务</span><p>任职期间已实际交付，结果来自真实业务项目。</p></div>
            <div><span>交互原型</span><p>使用模拟数据验证流程、交互与产品方案。</p></div>
            <div><span>规划能力</span><p>Agent 升级设计，尚未在生产环境上线。</p></div>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-card ${project.color}`} key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-meta">
                    <span className="project-category">{project.category}</span>
                    <span className="project-status">{project.status}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <div className="project-facts">
                    <span>{project.company}</span>
                    <span>{project.time}</span>
                    <span>{project.role}</span>
                  </div>
                  <p>{project.summary}</p>
                  <div className="project-tags">
                    {project.achievements.map((achievement) => <span key={achievement}>{achievement}</span>)}
                  </div>
                  <details className="project-details">
                    <summary>查看项目挑战、职责与解决方案 <ChevronDown /></summary>
                    <div className="project-detail-grid">
                      <div>
                        <strong>核心挑战</strong>
                        <p>{project.challenge}</p>
                      </div>
                      <div>
                        <strong>我的工作与方案</strong>
                        <ul>
                          {project.responsibilities.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                    </div>
                  </details>
                </div>
                <div className="project-agent">
                  <div className="project-agent-top">
                    <Bot />
                    <span>{project.agent.label}</span>
                  </div>
                  <h4>{project.agent.title}</h4>
                  <div className="project-agent-item">
                    <span>运行方式</span>
                    <p>{project.agent.workflow}</p>
                  </div>
                  <div className="project-agent-item">
                    <span>规则与人工边界</span>
                    <p>{project.agent.boundary}</p>
                  </div>
                  <div className="project-agent-item">
                    <span>验证方式</span>
                    <p>{project.agent.validation}</p>
                  </div>
                  {project.linkLabel ? (
                    <a className="project-agent-status" href={project.linkHref}>
                      {project.linkLabel} <ArrowRight />
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="agent-section content-section" id="agent">
        <div className="section-shell">
          <header className="agent-lab-heading">
            <span className="eyebrow">AGENT DESIGN LAB / 03</span>
            <div>
              <h2>Agent 设计与验证实验室</h2>
              <p>围绕两个个人项目，展示我如何从业务问题出发，设计 Agent 的目标、输入、工具、工作流与人工边界，并用指标验证方案是否成立。</p>
            </div>
          </header>

          <div className="agent-workbench">
            <div className="scenario-panel">
              <div className="lab-panel-title">
                <span>01 / PERSONAL AGENT PROJECT</span>
                <h3>选择一个个人项目</h3>
                <p>切换查看两个 Agent 项目的问题、蓝图、工作流与验证指标。</p>
              </div>
              <div className="scenario-options" role="group" aria-label="选择个人Agent项目">
                {agentProjects.map((project, index) => (
                  <button
                    type="button"
                    key={project.short}
                    className={activeProject === index ? "active" : ""}
                    aria-pressed={activeProject === index}
                    onClick={() => {
                      setActiveProject(index);
                      setActiveAgent(0);
                    }}
                  >
                    <span>0{index + 1}</span>
                    <div><strong>{project.short}</strong><small>{project.industry}</small></div>
                    <ChevronRight />
                  </button>
                ))}
              </div>
              <div className="scenario-problem">
                <span>项目要解决的问题</span>
                <p>{selectedProject.problem}</p>
                <a
                  className="agent-demo-link"
                  href={activeProject === 0 ? `${basePath}/agents/xhs/` : `${basePath}/agents/adpilot/`}
                >
                  打开在线体验 <ArrowRight />
                </a>
              </div>
            </div>

            <div className="blueprint-panel" aria-live="polite">
              <div className="blueprint-top">
                <div><span>AGENT BLUEPRINT</span><h3>{selectedProject.short}</h3></div>
              </div>
              <div className="fit-verdict"><Bot /><div><span>适用性判断</span><p>{selectedProject.fit}</p></div></div>
              <div className="blueprint-grid">
                <div><span>使用角色</span><p>{selectedProject.role}</p></div>
                <div><span>Agent 目标</span><p>{selectedProject.goal}</p></div>
                <div><span>业务输入</span><ul>{selectedProject.inputs.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><span>知识与工具</span><ul>{selectedProject.tools.map((item) => <li key={item}>{item}</li>)}</ul></div>
                <div><span>输出结果</span><p>{selectedProject.output}</p></div>
                <div><span>人工边界</span><p>{selectedProject.human}</p></div>
              </div>
              <div className="blueprint-validation"><ShieldCheck /><div><span>验证方式</span><strong>{selectedProject.validation}</strong></div></div>
            </div>
          </div>

          <div className="multi-agent-panel">
            <div className="multi-agent-header">
              <div>
                <span>02 / AGENT WORKFLOW</span>
                <h3>{selectedProject.workflowTitle}</h3>
                <p>{selectedProject.workflowDescription}</p>
              </div>
              <small>{selectedProject.runLabel}</small>
            </div>

            <div className="agent-node-list" role="group" aria-label="选择Agent节点">
              {selectedProject.agents.map((agent, index) => (
                <button
                  type="button"
                  key={agent.name}
                  className={activeAgent === index ? "active" : ""}
                  aria-pressed={activeAgent === index}
                  onClick={() => setActiveAgent(index)}
                >
                  <span>{agent.step}</span>
                  <strong>{agent.name}</strong>
                  <small>{agent.title}</small>
                </button>
              ))}
            </div>

            <div className="agent-run-detail" aria-live="polite">
              <div className="run-summary">
                <span>SELECTED NODE / {selectedAgent.step}</span>
                <h4>{selectedAgent.name}</h4>
                <strong>{selectedAgent.title}</strong>
              </div>
              <div className="run-data"><span>接收输入</span><p>{selectedAgent.input}</p></div>
              <div className="run-data"><span>执行动作</span><p>{selectedAgent.action}</p></div>
              <div className="run-data"><span>输出结果</span><p>{selectedAgent.output}</p></div>
              <div className="run-log"><span>RUN LOG</span><code>{selectedAgent.log}</code></div>
            </div>
          </div>

          <div className="validation-panel">
            <div className="validation-heading">
              <span>03 / VALIDATION & OBSERVABILITY</span>
              <h3>先定义怎样证明它有效</h3>
              <p>两个项目使用不同指标，既验证输出质量，也观察人工介入、安全、效率、成本与可追溯性。</p>
            </div>
            <div className="metric-grid">
              {selectedProject.metrics.map((metric) => (
                <div className="metric-card" key={metric.label}>
                  <span>{metric.label}</span>
                  <strong>{metric.target}</strong>
                  <small>{metric.note}</small>
                </div>
              ))}
            </div>
          </div>

          <p className="lab-disclaimer">当前展示两个个人项目的交互原型与模拟运行：页面中的结果、运行日志和置信度均为模拟内容，尚未调用真实模型；小红书项目不直接登录账号或自动发布，AdPilot 尚未连接真实广告平台。页面指标为验证目标，不代表已经达成的生产数据。</p>
        </div>
      </section>

      <section className="thinking-section content-section" id="thinking">
        <div className="section-shell">
          <SectionHeading
            eyebrow="MY THOUGHTS / 04"
            title="我的思考"
            description="这里记录我对工作、技术、生活与世界的一些问题和阶段性判断。不急着给出答案，先把问题想清楚。"
          />
          <div className="thinking-grid">
            {productThoughts.map((article) => (
              <article className="thinking-card" key={article.index}>
                <div className="thinking-card-top">
                  <span>{article.index}</span>
                </div>
                <p className="thinking-topic">{article.topic}</p>
                <h3>
                  {article.href ? <a href={article.href}>{article.title}</a> : article.title}
                </h3>
                <p className="thinking-summary">{article.summary}</p>
                <div className="thinking-card-footer">
                  {article.href ? (
                    <a className="thinking-read-link" href={article.href}>
                      阅读全文 <ArrowRight />
                    </a>
                  ) : (
                    <><span>THINKING · IN PROGRESS</span><ArrowRight /></>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell content-section" id="services">
        <SectionHeading
          eyebrow="CONSULTING & COLLABORATION / 05"
          title="从业务问题，到可验证的 Agent 方案"
          description="提供 Agent 机会诊断、方案设计、Demo 构建与验证落地服务；可以单项合作，也可以共同完成从问题定义到方案验证的完整过程。"
        />
        <div className="service-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-icon"><Icon /></div>
                <span>0{index + 1} / {service.subtitle}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <ul>
                  {service.outputs.map((output) => <li key={output}><Check />{output}</li>)}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="process-panel">
          <div className="process-intro">
            <span>END-TO-END</span>
            <h3>完整服务流程</h3>
            <p>先用最小成本验证方向，再逐步增加方案深度和交付范围。</p>
          </div>
          <ol className="process-steps">
            {steps.map((step, index) => (
              <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><strong>{step}</strong></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-layout">
          <div>
            <span className="eyebrow">CONTACT / 06</span>
            <h2>如果你有一个复杂的业务问题，我们可以先把它说清楚。</h2>
          </div>
          <div className="contact-card">
            <p>适合沟通的方向</p>
            <div className="contact-tags">
              <span>岗位邀请</span><span>产品咨询</span><span>解决方案</span>
              <span>原型 / Demo</span><span>Agent验证</span>
            </div>
            <Button asChild size="lg" className="contact-button">
              <a href="mailto:optivoyager@foxmail.com?subject=产品咨询与合作">
                <Mail /> 发送合作需求 <ArrowRight />
              </a>
            </Button>
            <div className="contact-meta">
              <span>EMAIL</span><a href="mailto:optivoyager@foxmail.com">optivoyager@foxmail.com</a>
              <span>WECHAT</span><strong>OptiVoyager</strong>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <div className="footer-brand"><span>YH</span><p>杨浩<br />PRODUCT MANAGER</p></div>
        <p>复杂 B 端产品 · 数据治理 · 规则引擎 · AI Agent</p>
        <a href="#top">回到顶部 <ArrowDownRight /></a>
      </footer>

      <a className="mobile-contact-bar" href="#contact">
        <BriefcaseBusiness /> 咨询与合作 <ArrowRight />
      </a>
    </main>
  );
}
