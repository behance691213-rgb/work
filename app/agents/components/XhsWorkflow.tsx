"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import {
  AlertTriangle, ArrowLeft, ArrowRight, BarChart3, Bot, Brain, Check,
  CheckCircle2, ClipboardCheck, Copy, FileSpreadsheet, ImageIcon, LayoutList,
  LoaderCircle, MessageSquareText, PenLine, RefreshCw, Route, Send, ShieldCheck,
  Sparkles, Target, Upload, Users, WandSparkles, X,
} from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type AgentId = "brief" | "planner" | "writer" | "visual" | "publisher" | "review";
type RunState = { status: "idle" | "running" | "done"; visibleLogs: number };
type Stage = "idle" | "planning" | "choose" | "producing" | "complete";
type ResultTab = "note" | "visual" | "publish" | "review";
type BriefForm = {
  topic: string; positioning: string; accountStage: string; series: string;
  audience: string; goal: string; style: string; format: string; pages: string;
  commercial: string; restrictions: string; historicalData: string;
};

const INITIAL_FORM: BriefForm = {
  topic: "我决定用100天，把自己的睡眠重新养一遍",
  positioning: "记录普通上班族改善睡眠的真实过程",
  accountStage: "冷启动",
  series: "100天睡眠实验 · 第1篇",
  audience: "长期晚睡、白天疲惫，但不知道从哪里开始改变的年轻职场人",
  goal: "互动与关注",
  style: "真实克制",
  format: "挑战记录",
  pages: "7",
  commercial: "非商业内容",
  restrictions: "不做医疗功效承诺；不说教；不夸大个人体验",
  historicalData: "",
};

const AGENTS = [
  { id: "brief" as AgentId, name: "Brief Agent", role: "需求解析", icon: ClipboardCheck, accent: "coral", logs: ["识别账号阶段、目标和内容边界", "补齐系列、页数与表达约束", "标记缺失数据与Agent假设"], output: "需求已结构化：冷启动系列首篇，目标是建立追更感与真实信任。", confidence: 94 },
  { id: "planner" as AgentId, name: "Planner Agent", role: "选题策划", icon: Brain, accent: "amber", logs: ["拆解目标用户的核心矛盾", "生成共鸣、记录、方法与实验方向", "评估用户价值、系列价值与风险"], output: "已生成4个选题方向，推荐从系列启动切入，并等待人工选择。", confidence: 88 },
  { id: "writer" as AgentId, name: "Writer Agent", role: "笔记生成", icon: PenLine, accent: "blue", logs: ["生成多维度标题候选", "组织钩子、共鸣、转折与行动段", "补充互动问题和下一篇预告"], output: "笔记完成：正文保持真实克制，标题与系列定位一致。", confidence: 91 },
  { id: "visual" as AgentId, name: "Visual Agent", role: "视觉提示", icon: ImageIcon, accent: "violet", logs: ["锁定人物、场景和共享视觉规范", "拆分7页传播目标与叠字文案", "匹配逐页Prompt、工具与模型"], output: "视觉方案完成：7页画面共享人物、卧室陈设与靛蓝色彩系统。", confidence: 86 },
  { id: "publisher" as AgentId, name: "Publisher Agent", role: "发布策略", icon: Send, accent: "green", logs: ["匹配发布时间与备选测试时间", "生成话题、投票与评论引导", "规划发布前后运营动作"], output: "发布策略完成：推荐工作日21:30，并设置24小时数据回填任务。", confidence: 82 },
  { id: "review" as AgentId, name: "Review Agent", role: "审核与复盘", icon: ShieldCheck, accent: "red", logs: ["检查标题、正文与图文一致性", "识别医疗承诺、AI腔与营销感", "生成发布前清单和发布后复盘框架"], output: "审核完成：1项表达建议已给出，修改后可发布；保留人工确认。", confidence: 93 },
] as const;

const TOPICS = [
  { id: "series", title: "用100天，把睡眠重新养一遍", type: "系列启动", value: "陪伴感", series: "强", level: "推荐", reason: "适合冷启动建立长期识别和追更理由。", risk: "需要稳定更新，避免系列中断。" },
  { id: "emotion", title: "明明很困，为什么我还是不肯睡", type: "情绪共鸣", value: "被理解", series: "中", level: "推荐", reason: "直接命中年轻职场人的夜间补偿心理。", risk: "需要真实经历支撑，避免泛情绪。" },
  { id: "method", title: "第一周先记录，不逼自己早睡", type: "方法清单", value: "可执行", series: "强", level: "推荐", reason: "行动门槛低，收藏价值和后续复盘空间明确。", risk: "封面需要避免像普通打卡模板。" },
  { id: "experiment", title: "把手机赶出卧室7天，会发生什么？", type: "行为实验", value: "新鲜感", series: "强", level: "备选", reason: "具备结果期待，适合做第二阶段实验内容。", risk: "不适合作为整个100天系列的第一篇。" },
];

const TITLES = [
  { text: "用100天，把睡眠重新养一遍", match: 92, clarity: 95, novelty: 83, series: 96, risk: "低" },
  { text: "睡不好以后，我不再逼自己立刻早睡", match: 91, clarity: 88, novelty: 92, series: 82, risk: "低" },
  { text: "这是我重新学习睡觉的第1天", match: 86, clarity: 90, novelty: 80, series: 95, risk: "低" },
  { text: "明明很困，为什么我还是不肯睡", match: 93, clarity: 91, novelty: 88, series: 76, risk: "低" },
];

const BODY_SECTIONS = [
  ["开头钩子", "我不是突然想通了，也不是买到了一件助眠神器。"],
  ["用户共鸣", "只是有一天发现，睡不好已经开始影响白天的情绪、工作和判断。"],
  ["内容转折", "所以我准备花100天，重新观察自己的睡眠，而不是继续依赖意志力。"],
  ["行动方法", "第一阶段不要求自己立刻早睡，只记录上床、手机、入睡和第二天状态。"],
  ["互动问题", "如果一起开始，你最想先记录手机、入睡、夜醒还是作息？"],
  ["下一篇预告", "下一篇会公开我的7天睡眠记录表，以及第一次复盘发现。"],
];

const VISUALS = [
  { page: 1, purpose: "封面 · 建立系列", headline: "用100天，把睡眠重新养一遍", overlay: "100天睡眠实验 · DAY 01", direction: "人物坐在床沿，手机扣在床头柜，左上方大面积留白。", prompt: "3:4 vertical editorial illustration, a tired young Chinese office worker sitting on the edge of a neat bed, smartphone face down on bedside table, moonlight from right, deep indigo muted lavender and warm cream, gentle gouache texture, large negative space upper left, consistent bedroom, no text, no watermark", tool: "Midjourney", model: "V8.2" },
  { page: 2, purpose: "共鸣 · 呈现影响", headline: "不是只有困，是整个人都被拖慢", overlay: "不是只有困\n是整个人都被拖慢", direction: "清晨办公桌，人物盯着屏幕无法集中，旁边有咖啡和清单。", prompt: "3:4 soft editorial illustration, same young Chinese office worker unfocused at morning desk, laptop, unfinished checklist, half-cold coffee, pale window light, muted blue and warm gray, blank area at top, no text", tool: "Ideogram", model: "4.0" },
  { page: 3, purpose: "转折 · 降低门槛", headline: "第一阶段，我不逼自己早睡", overlay: "先别逼自己早睡\n只记录7天", direction: "床边手账特写，出现7个无字留白记录格。", prompt: "3:4 design-led illustration, open sleep journal beside bed, seven clean empty tracking boxes, pencil, clock and folded blanket, warm lamp, indigo shadows, organized layout, no text, no numbers", tool: "Recraft", model: "V4" },
  { page: 4, purpose: "方法 · 说明记录项", headline: "每天只记4件事", overlay: "上床 / 手机 / 入睡 / 状态", direction: "四格静物：床、手机、月亮、清晨人物。", prompt: "3:4 four-panel editorial illustration, bed, face-down smartphone, crescent moon above pillow, refreshed person near morning window, coherent indigo lavender cream palette, clean sections, no text", tool: "Recraft", model: "V4" },
  { page: 5, purpose: "解释 · 建立实验意识", headline: "我想验证的，不是万能方法", overlay: "只找真正影响我的变量", direction: "人物面前出现手机、压力、环境、时钟四个视觉线索。", prompt: "3:4 conceptual editorial illustration, same office worker observing smartphone glow, thought cloud, moonlit curtain and bedside clock, deep indigo lavender cream, gouache grain, no medical imagery, no text", tool: "Midjourney", model: "V8.2" },
  { page: 6, purpose: "总结 · 收藏清单", headline: "第一周，只完成这份清单", overlay: "记录，不评判\n第7天再复盘", direction: "米白清单卡放在枕边，四个空白勾选位。", prompt: "3:4 clean checklist editorial illustration, blank cream card beside indigo pillow, four empty circular spaces, pencil, moonlit fabric, precise grid, tactile paper, no text, no symbols", tool: "Recraft", model: "V4" },
  { page: 7, purpose: "互动 · 预告下一篇", headline: "如果一起开始，你最想记录什么？", overlay: "手机 / 入睡 / 夜醒 / 作息", direction: "人物在窗边合上手账，夜色过渡到微亮。", prompt: "3:4 hopeful editorial illustration, same office worker closing journal near bedroom window, night turning to dawn, moon blue lavender warm cream, subject lower right, blank space left, no text", tool: "Midjourney", model: "V8.2" },
];

function initialRunState() { return Object.fromEntries(AGENTS.map((agent) => [agent.id, { status: "idle", visibleLogs: 0 }])) as Record<AgentId, RunState>; }

export default function XhsWorkflow() {
  const [form, setForm] = useState<BriefForm>(INITIAL_FORM);
  const [stage, setStage] = useState<Stage>("idle");
  const [runState, setRunState] = useState<Record<AgentId, RunState>>(initialRunState);
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0].id);
  const [tab, setTab] = useState<ResultTab>("note");
  const [uploaded, setUploaded] = useState<{ name: string; rows: number } | null>(null);
  const [copied, setCopied] = useState(false);
  const [command, setCommand] = useState("");
  const [routeFeedback, setRouteFeedback] = useState("");
  const [metrics, setMetrics] = useState({ exposure: "", clicks: "", likes: "", saves: "", comments: "", follows: "" });
  const [reviewFeedback, setReviewFeedback] = useState("");
  const timers = useRef<number[]>([]);
  const flowRef = useRef<HTMLElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  const running = stage === "planning" || stage === "producing";
  const topic = TOPICS.find((item) => item.id === selectedTopic) ?? TOPICS[0];

  function clearTimers() { timers.current.forEach((timer) => window.clearTimeout(timer)); timers.current = []; }
  useEffect(() => clearTimers, []);

  function update<K extends keyof BriefForm>(key: K, value: BriefForm[K]) { setForm((current) => ({ ...current, [key]: value })); }

  function runAgents(ids: AgentId[], complete: () => void) {
    let cursor = 80;
    ids.forEach((id) => {
      const agent = AGENTS.find((item) => item.id === id)!;
      timers.current.push(window.setTimeout(() => setRunState((current) => ({ ...current, [id]: { status: "running", visibleLogs: 0 } })), cursor));
      agent.logs.forEach((_, index) => { cursor += 260; timers.current.push(window.setTimeout(() => setRunState((current) => ({ ...current, [id]: { status: "running", visibleLogs: index + 1 } })), cursor)); });
      cursor += 180;
      timers.current.push(window.setTimeout(() => setRunState((current) => ({ ...current, [id]: { status: "done", visibleLogs: agent.logs.length } })), cursor));
      cursor += 100;
    });
    timers.current.push(window.setTimeout(complete, cursor + 80));
  }

  function start(event: FormEvent) {
    event.preventDefault(); clearTimers(); setRunState(initialRunState()); setStage("planning"); setRouteFeedback(""); setReviewFeedback("");
    window.requestAnimationFrame(() => flowRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    runAgents(["brief", "planner"], () => setStage("choose"));
  }

  function continueProduction() {
    clearTimers(); setStage("producing");
    runAgents(["writer", "visual", "publisher", "review"], () => { setStage("complete"); setTab("note"); window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50); });
  }

  function reset() { clearTimers(); setForm(INITIAL_FORM); setStage("idle"); setRunState(initialRunState()); setSelectedTopic(TOPICS[0].id); setUploaded(null); setRouteFeedback(""); setReviewFeedback(""); }

  async function handleFile(event: ChangeEvent<HTMLInputElement>) { const file = event.target.files?.[0]; if (!file) return; let rows = 30; if (file.name.toLowerCase().endsWith(".csv")) { const text = await file.text(); rows = Math.max(0, text.split(/\r?\n/).filter(Boolean).length - 1); } setUploaded({ name: file.name, rows }); update("historicalData", `已上传${file.name}，共${rows}条历史笔记记录`); }

  function applyCommand(value = command) {
    const text = value.trim(); if (!text) return;
    if (text.includes("选题") || text.includes("冲突")) { setRouteFeedback("已路由至Planner Agent：保留系列定位，重新提高选题冲突感。"); }
    else if (text.includes("标题")) { setTab("note"); setRouteFeedback("已路由至Writer Agent：只重写标题候选，正文和视觉方案保持不变。"); }
    else if (text.includes("第3页") || text.includes("清单")) { setTab("visual"); setRouteFeedback("已路由至Visual Agent：第3页调整为清单构图，其他页面不变。"); }
    else if (text.includes("摄影")) { setTab("visual"); setRouteFeedback("已路由至Visual Agent：共享视觉规范切换为生活方式摄影，人物与场景一致性继续锁定。"); }
    else if (text.includes("时间") || text.includes("发布")) { setTab("publish"); setRouteFeedback("已路由至Publisher Agent：重新评估发布时间和首小时运营动作。"); }
    else if (text.includes("风险") || text.includes("审核")) { setTab("review"); setRouteFeedback("已路由至Review Agent：重新执行一致性、医疗承诺与AI表达检查。"); }
    else setRouteFeedback("Brief Agent已记录修改要求，并将任务路由给受影响的专业Agent。");
    setCommand("");
  }

  function analyzePerformance() {
    const exposure = Number(metrics.exposure) || 0; const clicks = Number(metrics.clicks) || 0; const likes = Number(metrics.likes) || 0; const saves = Number(metrics.saves) || 0;
    if (!exposure) { setReviewFeedback("请至少填写曝光量，Review Agent才能完成发布后复盘。"); return; }
    const ctr = clicks ? (clicks / exposure) * 100 : 0; const saveLike = likes ? saves / likes : 0;
    setReviewFeedback(`复盘完成：封面点击率${ctr ? `${ctr.toFixed(1)}%` : "暂无"}，收藏/点赞比${likes ? saveLike.toFixed(2) : "暂无"}。${saveLike >= .5 ? "内容价值信号较好，下一篇建议保留正文结构，重点测试封面标题。" : "收藏意愿偏弱，下一篇需要增加可保存的清单或记录模板。"}`);
  }

  async function copyPlan() { const payload = { brief: form, selectedTopic: topic, titles: TITLES, body: BODY_SECTIONS, visualPages: VISUALS }; await navigator.clipboard.writeText(JSON.stringify(payload, null, 2)); setCopied(true); window.setTimeout(() => setCopied(false), 1400); }

  return <main className="agent-studio studio-coral xflow-page">
    <header className="studio-header"><a href={`${basePath}/#agent`}><ArrowLeft />返回在线简历</a><div className="studio-brand"><span>YH</span><strong>CONTENT LAB</strong></div><div className="model-chip"><i />DeepSeek V4 · DEMO</div></header>
    <section className="studio-hero xflow-hero"><div><span className="studio-eyebrow">XHS MULTI-AGENT WORKFLOW</span><h1>从模糊需求，到一篇可发布、可复盘的小红书笔记。</h1><p>Brief解析需求，Planner策划选题，Writer与Visual完成内容，Publisher制定发布策略，Review负责审核和数据复盘。</p></div><aside><ShieldCheck /><span>运行边界</span><p>当前为安全演示，不登录小红书、不自动发布；所有内容和发布动作必须人工确认。</p></aside></section>

    <section className="xflow-container">
      <form className="xflow-brief" onSubmit={start}>
        <div className="xflow-title"><span>01 / CONTENT BRIEF</span><h2>填写内容任务</h2><p>示例已预填，可替换为你的真实账号信息。</p></div>
        <div className="xflow-fields">
          <label className="wide"><span>内容主题</span><input required value={form.topic} onChange={(e) => update("topic", e.target.value)} disabled={running} /></label>
          <label><span>账号阶段</span><select value={form.accountStage} onChange={(e) => update("accountStage", e.target.value)} disabled={running}><option>冷启动</option><option>增长期</option><option>稳定期</option></select></label>
          <label><span>所属系列</span><input value={form.series} onChange={(e) => update("series", e.target.value)} disabled={running} /></label>
          <label className="wide"><span>账号定位</span><input value={form.positioning} onChange={(e) => update("positioning", e.target.value)} disabled={running} /></label>
          <label className="wide"><span>目标用户</span><textarea rows={2} value={form.audience} onChange={(e) => update("audience", e.target.value)} disabled={running} /></label>
          <label><span>内容目标</span><select value={form.goal} onChange={(e) => update("goal", e.target.value)} disabled={running}><option>互动与关注</option><option>提高收藏</option><option>建立信任</option><option>产品转化</option></select></label>
          <label><span>表达风格</span><select value={form.style} onChange={(e) => update("style", e.target.value)} disabled={running}><option>真实克制</option><option>轻松口语</option><option>专业理性</option><option>温柔治愈</option></select></label>
          <label><span>内容形式</span><select value={form.format} onChange={(e) => update("format", e.target.value)} disabled={running}><option>挑战记录</option><option>经验分享</option><option>知识科普</option><option>步骤清单</option></select></label>
          <label><span>图文页数</span><select value={form.pages} onChange={(e) => update("pages", e.target.value)} disabled={running}><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option></select></label>
          <label><span>商业属性</span><select value={form.commercial} onChange={(e) => update("commercial", e.target.value)} disabled={running}><option>非商业内容</option><option>品牌合作</option><option>产品种草</option><option>自有产品</option></select></label>
          <label className="wide"><span>内容边界</span><textarea rows={2} value={form.restrictions} onChange={(e) => update("restrictions", e.target.value)} disabled={running} /></label>
        </div>
        <div className="xflow-upload"><div><FileSpreadsheet /><span><strong>历史笔记数据</strong><small>支持CSV / XLSX / XLS；用于Planner判断与Review复盘</small></span></div>{uploaded ? <div className="xflow-file"><span>{uploaded.name}<small>{uploaded.rows}条记录</small></span><button type="button" onClick={() => { setUploaded(null); update("historicalData", ""); }}><X /></button></div> : <label><Upload />上传数据<input type="file" accept=".csv,.xlsx,.xls" onChange={handleFile} /></label>}</div>
        <div className="xflow-actions"><button type="submit" disabled={running}><WandSparkles />{running ? "Agent运行中" : "启动内容工作流"}<ArrowRight /></button><button type="button" onClick={reset}><RefreshCw />恢复示例</button></div>
      </form>

      <section className="xflow-agents" ref={flowRef} aria-live="polite">
        <div className="xflow-title"><span>02 / AGENT PIPELINE</span><h2>六Agent协作过程</h2><p>显示任务日志和交付结果，不展示模型内部推理。</p></div>
        <div className="xflow-route"><span><Route />Brief</span><i /><span>Planner</span><i /><span>人工选题</span><i /><span>Writer</span><i /><span>Visual</span><i /><span>Publisher</span><i /><span>Review</span></div>
        <div className="xflow-agent-list">{AGENTS.map((agent) => { const state = runState[agent.id]; const Icon = agent.icon; return <article className={`is-${state.status} accent-${agent.accent}`} key={agent.id}><div className="xflow-agent-icon">{state.status === "running" ? <LoaderCircle className="spin" /> : state.status === "done" ? <CheckCircle2 /> : <Icon />}</div><div className="xflow-agent-body"><div><strong>{agent.name}</strong><span>{agent.role}</span></div>{state.visibleLogs ? <ul>{agent.logs.slice(0, state.visibleLogs).map((log) => <li key={log}><Check />{log}</li>)}</ul> : <p>等待上游任务</p>}{state.status === "done" ? <aside><span>{agent.output}</span><strong>置信度 {agent.confidence}%</strong></aside> : null}</div></article>; })}</div>

        {stage === "choose" ? <div className="xflow-topic-review"><div><LayoutList /><span><strong>Planner已完成选题策划</strong><small>请选择一个方向，再继续生成笔记与视觉方案</small></span></div><div className="xflow-topic-grid">{TOPICS.map((item) => <button type="button" className={selectedTopic === item.id ? "is-selected" : ""} onClick={() => setSelectedTopic(item.id)} key={item.id}><div><span>{item.type}</span><i>{item.level}</i></div><h3>{item.title}</h3><dl><div><dt>用户价值</dt><dd>{item.value}</dd></div><div><dt>系列价值</dt><dd>{item.series}</dd></div></dl><p>{item.reason}</p><small>风险：{item.risk}</small></button>)}</div><button className="xflow-continue" type="button" onClick={continueProduction}><CheckCircle2 />选择“{topic.title}”并继续生成</button></div> : null}
      </section>

      {stage === "complete" ? <section className="xflow-results" ref={resultRef}>
        <div className="xflow-result-head"><div className="xflow-title"><span>03 / COMPLETE OUTPUT</span><h2>完整内容方案</h2><p>演示模式 · 配置后端后可切换真实模型生成</p></div><button type="button" onClick={copyPlan}>{copied ? <Check /> : <Copy />}{copied ? "已复制" : "复制JSON"}</button></div>
        <div className="xflow-result-tabs">{([['note','Writer笔记'],['visual','Visual图文'],['publish','Publisher发布'],['review','Review审核复盘']] as [ResultTab,string][]).map(([id,label]) => <button type="button" className={tab === id ? "is-active" : ""} onClick={() => setTab(id)} key={id}>{label}</button>)}</div>

        {tab === "note" ? <div className="xflow-tab"><div className="xflow-brief-summary"><article><span>Brief解析</span><strong>{form.accountStage} · {form.goal}</strong><p>{form.audience}</p></article><article><span>Planner选题</span><strong>{topic.title}</strong><p>{topic.reason}</p></article></div><h3 className="xflow-section-label">标题多维评价</h3><div className="xflow-title-table"><div><span>标题</span><span>用户</span><span>清晰</span><span>新鲜</span><span>系列</span><span>风险</span></div>{TITLES.map((item, index) => <article key={item.text}><strong><i>0{index + 1}</i>{item.text}</strong><span>{item.match}</span><span>{item.clarity}</span><span>{item.novelty}</span><span>{item.series}</span><span>{item.risk}</span></article>)}</div><h3 className="xflow-section-label">结构化正文</h3><div className="xflow-body-sections">{BODY_SECTIONS.map(([label, content]) => <article key={label}><span>{label}</span><p>{content}</p><button type="button" onClick={() => { setRouteFeedback(`已路由至Writer Agent：只重写“${label}”段落。`); }}><RefreshCw />局部重写</button></article>)}</div></div> : null}

        {tab === "visual" ? <div className="xflow-tab"><div className="xflow-visual-lock"><ImageIcon /><span><strong>共享视觉锁定</strong><small>3:4竖版 · 深靛蓝/薰衣草紫/暖米白 · 同一人物和卧室 · AI生成无字底图</small></span><i>STYLE LOCKED</i></div><div className="xflow-visual-grid">{VISUALS.map((item) => <article key={item.page}><div><span>PAGE {String(item.page).padStart(2,"0")}</span><i>{item.purpose}</i></div><h3>{item.headline}</h3><dl><div><dt>叠字文案</dt><dd>{item.overlay}</dd></div><div><dt>画面方向</dt><dd>{item.direction}</dd></div></dl><div className="xflow-prompt"><span>IMAGE PROMPT</span><code>{item.prompt}</code></div><footer><strong>{item.tool}</strong><span>{item.model}</span><button type="button" onClick={() => { setRouteFeedback(`已路由至Visual Agent：只修改第${item.page}页画面。`); }}><RefreshCw />修改本页</button></footer></article>)}</div></div> : null}

        {tab === "publish" ? <div className="xflow-tab xflow-publish"><div className="xflow-publish-grid"><article><span>推荐发布时间</span><strong>下一个工作日 21:30</strong><small>备选测试：周日20:30或工作日22:20</small></article><article><span>互动投票</span><strong>你目前最大的睡眠问题是什么？</strong><small>放不下手机 / 躺下睡不着 / 容易醒 / 作息不规律</small></article></div><div className="xflow-tags">{["#睡眠改善","#100天挑战","#真实记录","#年轻职场人","#早睡计划","#睡眠日记"].map((tag) => <span key={tag}>{tag}</span>)}</div><div className="xflow-publish-actions"><article><i>发布前30分钟</i><p>检查封面首屏、系列编号、错别字和图片顺序。</p></article><article><i>发布后30分钟</i><p>优先回复第一批真实经历型评论，建立讨论氛围。</p></article><article><i>发布后24小时</i><p>回填曝光、点击、收藏、评论、分享和涨粉。</p></article></div></div> : null}

        {tab === "review" ? <div className="xflow-tab"><div className="xflow-review-summary"><div><ShieldCheck /><span><strong>修改后可发布</strong><small>内容一致性通过 · AI表达痕迹低 · 营销感低</small></span></div><article><AlertTriangle /><p>风险表达建议：避免“解决失眠”，调整为“这是我的个人尝试，实际感受可能因人而异”。</p></article></div><div className="xflow-check-grid">{["标题与正文一致","图文与正文一致","系列编号正确","无医疗功效承诺","无绝对化表达","互动问题自然","AI无字底图要求明确","发布前保留人工确认"].map((item) => <span key={item}><Check />{item}</span>)}</div><div className="xflow-metrics"><div><BarChart3 /><span><strong>发布后数据复盘</strong><small>至少填写曝光量，Review Agent将判断问题位于封面、内容还是互动。</small></span></div><section>{Object.entries({ exposure:"曝光", clicks:"封面点击", likes:"点赞", saves:"收藏", comments:"评论", follows:"涨粉" }).map(([key,label]) => <label key={key}><span>{label}</span><input type="number" min="0" value={metrics[key as keyof typeof metrics]} onChange={(e) => setMetrics((current) => ({ ...current, [key]: e.target.value }))} /></label>)}</section><button type="button" onClick={analyzePerformance}><Sparkles />生成发布后复盘</button>{reviewFeedback ? <p>{reviewFeedback}</p> : null}</div></div> : null}

        <div className="xflow-command"><div><MessageSquareText /><span><strong>继续修改内容</strong><small>Brief Agent识别意图，并路由到对应Agent</small></span></div><div>{["换一组更有冲突感的选题","标题不要出现100天","第3页改成清单","全部图片改成摄影风格","重新判断发布时间","重新审核内容风险"].map((item) => <button type="button" onClick={() => applyCommand(item)} key={item}>{item}</button>)}</div><section><input value={command} onChange={(e) => setCommand(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") applyCommand(); }} placeholder="例如：正文缩短到250字" /><button type="button" onClick={() => applyCommand()}><Send />发送修改</button></section>{routeFeedback ? <p><Route />{routeFeedback}</p> : null}</div>
      </section> : null}
    </section>

    <footer className="studio-footer"><div><Bot /><span>产品设计重点</span></div><p>需求解析 × 人工选题 × 内容视觉协作 × 发布审核 × 数据复盘闭环</p><a href={`${basePath}/#projects`}>查看项目设计过程 <ArrowRight /></a></footer>
  </main>;
}
