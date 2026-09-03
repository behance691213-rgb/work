"use client";

import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, AlertTriangle, ArrowLeft, Brain, Check, CheckCircle2, ChevronRight,
  CircleDollarSign, ClipboardCheck, Clock3, Coins, Copy, Database, FileSpreadsheet,
  Gauge, Globe2, Languages, LoaderCircle, MapPinned, MessageSquareText, Network,
  RefreshCw, Route, Send, ShieldCheck, Target, TrendingUp, Upload,
  Users, Wallet, WandSparkles, X,
} from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CASE_PLANS, MarketMode, PLATFORM_GROUPS, PLATFORM_META, Scenario, SCENARIOS } from "./AdOpsCases";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
type AgentId = "supervisor" | "strategy" | "audience" | "budget" | "analytics";
type AgentRunState = { status: "idle" | "running" | "done"; visibleLogs: number };
type ResultTab = "overview" | "creative" | "structure" | "monitor";
type UploadState = { name: string; size: string; rows: number; message: string } | null;

const AGENTS = [
  { id: "supervisor" as AgentId, name: "Supervisor Agent", role: "任务拆解 · 动态路由", icon: Route, accent: "indigo", logs: ["校验市场、国家、语言、币种与目标", "识别可用平台和数据完整度", "编排Audience与Analytics并行任务"], basis: "任务简报 + 市场可用性规则", confidence: 94 },
  { id: "audience" as AgentId, name: "Audience Agent", role: "受众洞察 · 本地化分层", icon: Users, accent: "fuchsia", logs: ["拆分核心、拓展与再营销人群", "匹配国家、语言和本地消费场景", "生成排除人群与平台定向建议"], basis: "市场属性 + 产品场景 + 历史转化标签", confidence: 86 },
  { id: "analytics" as AgentId, name: "Analytics Agent", role: "数据标准化 · 效果诊断", icon: Activity, accent: "emerald", logs: ["统一平台指标、币种、时区与归因窗口", "匹配业务目标对应的核心指标", "识别素材、预算和漏斗异常"], basis: "历史报表 + 统一指标模型", confidence: 88 },
  { id: "strategy" as AgentId, name: "Strategy Agent", role: "市场策略 · 渠道组合", icon: Brain, accent: "violet", logs: ["整合受众洞察与历史诊断", "设计发现、承接与再营销链路", "规划探索、验证和放量阶段"], basis: "Audience输出 + Analytics诊断 + 平台能力", confidence: 84 },
  { id: "budget" as AgentId, name: "Budget Agent", role: "多币种预算 · 止损放量", icon: Coins, accent: "sky", logs: ["按国家、平台和阶段拆分预算", "生成目标成本与止损线", "保留20%机动预算并限制单日调整"], basis: "Strategy方案 + 目标成本 + 市场基准", confidence: 91 },
] as const;

function initialAgentState() {
  return Object.fromEntries(AGENTS.map((agent) => [agent.id, { status: "idle", visibleLogs: 0 }])) as Record<AgentId, AgentRunState>;
}

export default function AdOpsConsole() {
  const initial = SCENARIOS[0];
  const [scenarioId, setScenarioId] = useState(initial.id);
  const [marketMode, setMarketMode] = useState<MarketMode>(initial.marketMode);
  const [region, setRegion] = useState(initial.region);
  const [countries, setCountries] = useState(initial.countries);
  const [language, setLanguage] = useState(initial.language);
  const [currency, setCurrency] = useState(initial.currency);
  const [timezone, setTimezone] = useState(initial.timezone);
  const [product, setProduct] = useState(initial.product);
  const [objective, setObjective] = useState(initial.objective);
  const [budget, setBudget] = useState(initial.budget);
  const [goal, setGoal] = useState(initial.goal);
  const [duration, setDuration] = useState(initial.duration);
  const [price, setPrice] = useState(initial.price);
  const [targetCost, setTargetCost] = useState(initial.targetCost);
  const [audience, setAudience] = useState(initial.audience);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(initial.platforms);
  const [upload, setUpload] = useState<UploadState>(null);
  const [running, setRunning] = useState(false);
  const [approvalPending, setApprovalPending] = useState(false);
  const [agentState, setAgentState] = useState<Record<AgentId, AgentRunState>>(initialAgentState);
  const [showDashboard, setShowDashboard] = useState(false);
  const [resultTab, setResultTab] = useState<ResultTab>("overview");
  const [command, setCommand] = useState("");
  const [commandFeedback, setCommandFeedback] = useState("");
  const [copied, setCopied] = useState(false);
  const timers = useRef<number[]>([]);
  const pipelineRef = useRef<HTMLElement>(null);
  const dashboardRef = useRef<HTMLElement>(null);

  const activeScenario = SCENARIOS.find((scenario) => scenario.id === scenarioId) ?? initial;
  const casePlan = CASE_PLANS[scenarioId] ?? CASE_PLANS.sleep;
  const currencySymbol = currency === "CNY" ? "¥" : currency === "EUR" ? "€" : currency === "GBP" ? "£" : currency === "JPY" ? "¥" : "$";
  const availablePlatforms = PLATFORM_GROUPS[marketMode];
  const safeBudget = useMemo(() => Math.max(1, Number(budget) || 50000), [budget]);
  const safeGoal = Math.max(0.1, Number(goal) || 3);
  const executionBudget = Math.round(safeBudget * 0.8);
  const reserveBudget = safeBudget - executionBudget;
  const platformPlan = useMemo(() => {
    const platforms = selectedPlatforms.length ? selectedPlatforms : [marketMode === "china" ? "小红书" : "Google Ads"];
    const totalWeight = platforms.reduce((sum, platform) => sum + (casePlan.weights[platform] || 10), 0);
    return platforms.map((platform, index) => {
      const allocatedBefore = platforms.slice(0, index).reduce(
        (sum, previousPlatform) => sum + Math.round(executionBudget * (casePlan.weights[previousPlatform] || 10) / totalWeight),
        0,
      );
      const amount = index === platforms.length - 1
        ? executionBudget - allocatedBefore
        : Math.round(executionBudget * (casePlan.weights[platform] || 10) / totalWeight);
      const unitCost = casePlan.unitCosts[platform] ?? Math.max(1, Number(targetCost) || 1);
      const forecast = casePlan.unitLabel === "CPM" ? Math.round(amount / unitCost * 1000 / Math.max(1, safeGoal)) : Math.max(1, Math.round(amount / unitCost));
      return {
        name: platform,
        ratio: amount / safeBudget * 100,
        amount,
        role: casePlan.roles[platform] ?? PLATFORM_META[platform]?.role ?? "新增渠道验证",
        unitCost,
        forecast,
        color: PLATFORM_META[platform]?.color ?? "#8b5cf6",
      };
    });
  }, [casePlan, executionBudget, marketMode, safeBudget, safeGoal, selectedPlatforms, targetCost]);
  const totalForecast = platformPlan.reduce((sum, item) => sum + item.forecast, 0);
  const reviewLabel = marketMode === "china" ? "国内方案" : marketMode === "overseas" ? "海外方案" : "全球联动方案";

  function clearTimers() { timers.current.forEach((timer) => window.clearTimeout(timer)); timers.current = []; }
  useEffect(() => clearTimers, []);

  function selectScenario(scenario: Scenario) {
    if (running) return;
    clearTimers();
    setScenarioId(scenario.id); setMarketMode(scenario.marketMode); setRegion(scenario.region); setCountries(scenario.countries);
    setLanguage(scenario.language); setCurrency(scenario.currency); setTimezone(scenario.timezone); setProduct(scenario.product);
    setObjective(scenario.objective); setBudget(scenario.budget); setGoal(scenario.goal); setDuration(scenario.duration);
    setPrice(scenario.price); setTargetCost(scenario.targetCost); setAudience(scenario.audience); setSelectedPlatforms(scenario.platforms);
    setUpload(null); setApprovalPending(false); setShowDashboard(false); setAgentState(initialAgentState()); setCommandFeedback("");
  }
  function changeMarketMode(mode: MarketMode) {
    if (running || mode === marketMode) return;
    selectScenario(SCENARIOS.find((scenario) => scenario.marketMode === mode) ?? SCENARIOS[0]);
  }
  function togglePlatform(platform: string) {
    if (running) return;
    setSelectedPlatforms((current) => current.includes(platform) ? current.filter((item) => item !== platform) : [...current, platform]);
  }
  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]; if (!file) return;
    let rows = 0; let message = "文件已读取；演示版将在接入真实表格解析器后识别字段与行数。";
    if (file.name.toLowerCase().endsWith(".csv")) {
      const text = await file.text(); rows = Math.max(0, text.split(/\r?\n/).filter(Boolean).length - 1);
      message = `已识别${rows.toLocaleString()}条记录，可用于校准${casePlan.unitLabel}、${casePlan.forecastLabel}与异常阈值。`;
    }
    setUpload({ name: file.name, size: file.size > 1024 * 1024 ? `${(file.size / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`, rows, message });
  }
  function runAgents(agentIds: AgentId[], onComplete: () => void) {
    let cursor = 100;
    agentIds.forEach((agentId) => {
      const agent = AGENTS.find((item) => item.id === agentId)!;
      timers.current.push(window.setTimeout(() => setAgentState((current) => ({ ...current, [agentId]: { status: "running", visibleLogs: 0 } })), cursor));
      agent.logs.forEach((_, logIndex) => {
        cursor += 300;
        timers.current.push(window.setTimeout(() => setAgentState((current) => ({ ...current, [agentId]: { status: "running", visibleLogs: logIndex + 1 } })), cursor));
      });
      cursor += 220;
      timers.current.push(window.setTimeout(() => setAgentState((current) => ({ ...current, [agentId]: { status: "done", visibleLogs: agent.logs.length } })), cursor));
      cursor += 140;
    });
    timers.current.push(window.setTimeout(onComplete, cursor + 120));
  }
  function runParallelAgents(agentIds: AgentId[], onComplete: () => void) {
    agentIds.forEach((agentId) => {
      const agent = AGENTS.find((item) => item.id === agentId)!;
      timers.current.push(window.setTimeout(() => setAgentState((current) => ({ ...current, [agentId]: { status: "running", visibleLogs: 0 } })), 80));
      agent.logs.forEach((_, logIndex) => timers.current.push(window.setTimeout(() => setAgentState((current) => ({ ...current, [agentId]: { status: "running", visibleLogs: logIndex + 1 } })), 300 * (logIndex + 1))));
      timers.current.push(window.setTimeout(() => setAgentState((current) => ({ ...current, [agentId]: { status: "done", visibleLogs: agent.logs.length } })), 1120));
    });
    timers.current.push(window.setTimeout(onComplete, 1280));
  }
  function runAnalysis() {
    clearTimers(); setRunning(true); setApprovalPending(false); setShowDashboard(false); setCommandFeedback(""); setAgentState(initialAgentState());
    window.requestAnimationFrame(() => pipelineRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    runAgents(["supervisor"], () => runParallelAgents(["audience", "analytics"], () => runAgents(["strategy", "budget"], () => { setRunning(false); setApprovalPending(true); })));
  }
  function approveStrategy() {
    clearTimers(); setApprovalPending(false); setRunning(true);
    timers.current.push(window.setTimeout(() => {
      setRunning(false); setShowDashboard(true); setResultTab("overview");
      window.setTimeout(() => dashboardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }, 900));
  }
  function agentOutput(id: AgentId) {
    if (id === "supervisor") return `已识别“${activeScenario.label}”，按${countries}、${language}、${currency}和${objective}完成任务拆解。`;
    if (id === "audience") return casePlan.audienceStrategy;
    if (id === "analytics") return casePlan.diagnostic;
    if (id === "strategy") return casePlan.strategy;
    return `执行预算${currencySymbol}${executionBudget.toLocaleString()}，机动预算${currencySymbol}${reserveBudget.toLocaleString()}；${casePlan.unitLabel}止损和放量动作均需人工批准。`;
  }
  function applyCommand(value = command) {
    const text = value.trim(); if (!text) return;
    if (text.includes("3万") || text.includes("30000")) {
      setBudget("30000"); setCommandFeedback(`Budget Agent已将总预算调整为${currencySymbol}30,000，并重新保留20%机动预算。`);
    } else if (text.includes("小红书") && text.includes("抖音")) {
      setSelectedPlatforms(["小红书", "抖音"]); setCommandFeedback("Strategy Agent已保留小红书与抖音，Budget Agent同步重新分配80%执行预算。");
    } else if (text.includes("4.0") || text.includes("ROI调整为4")) {
      if (casePlan.goalLabel.includes("ROAS")) { setGoal("4.0"); setCommandFeedback("目标ROAS已调整为4.0x，止损线与放量门槛同步收紧。"); }
      else setCommandFeedback(`当前案例核心目标为${casePlan.goalLabel}，未强制改成ROAS。`);
    } else if (text.includes("美国")) {
      selectScenario(SCENARIOS[2]); setCommandFeedback("Supervisor已切换为美国·跨境电商案例，并同步重载对应策略、素材和监控规则。");
    } else if (text.includes("Google")) {
      setSelectedPlatforms((current) => current.includes("Google Ads") ? current : [...current, "Google Ads"]);
      setCommandFeedback("已增加Google Ads，Strategy与Budget Agent将按当前案例重新分配执行预算。");
    } else if (text.includes("素材")) {
      setResultTab("creative"); setCommandFeedback(`已切换至“${activeScenario.label}”专属素材方案。`);
    } else setCommandFeedback("Supervisor已记录修改要求，并只路由给受影响的专业Agent。");
    setCommand("");
  }
  async function copyPlan() {
    const payload = {
      scenario: activeScenario.label, marketMode, region, countries, language, currency, timezone, product, objective,
      totalBudget: safeBudget, executionBudget, reserveBudget, goal: `${safeGoal}${casePlan.goalSuffix}`, audience,
      strategy: casePlan.strategy, platforms: platformPlan, creatives: casePlan.creatives, anomalies: casePlan.anomalies,
      note: "模拟预测，仅用于产品演示；真实投放结果需结合账户数据验证。",
    };
    await navigator.clipboard.writeText(JSON.stringify(payload, null, 2)); setCopied(true); window.setTimeout(() => setCopied(false), 1400);
  }

  return <main className="adops-shell">
    <header className="adops-topbar"><a href={`${basePath}/#agent`}><ArrowLeft />返回在线简历</a><div><span>YH</span><strong>ADPILOT</strong></div><small>DEMO · 模拟数据</small></header>
      <section className="adops-console adops-console-v2">
      <div className="adops-heading"><div><span>GLOBAL ADOPS ORCHESTRATION / INTERACTIVE PROTOTYPE</span><h1>一个Supervisor，编排全球广告投放决策。</h1><p>覆盖中国与海外市场：Supervisor负责任务拆解与路由，Audience、Analytics并行分析，Strategy生成渠道组合，Budget完成多币种分配，最后由Human Review批准。</p></div><div className="adops-safety"><Globe2 /><strong>全球市场模式</strong><p>当前使用预设案例和模拟数据验证流程；不调用真实模型，不登录真实广告账户，不创建计划，不修改出价，也不会消耗预算。</p></div></div>

      <section className="adops-task-card adops-brief-card">
        <div className="adops-task-title"><span>01 / BUSINESS BRIEF</span><h2>创建投放任务</h2></div>
        <div className="adops-market-modes" aria-label="投放市场模式">{([['china','中国市场'],['overseas','海外市场'],['global','全球联动']] as [MarketMode,string][]).map(([id,label]) => <button type="button" className={marketMode === id ? "is-active" : ""} onClick={() => changeMarketMode(id)} disabled={running} key={id}><Globe2 />{label}</button>)}</div>
        <div className="adops-scenarios" aria-label="案例模板">{SCENARIOS.map((scenario) => <button type="button" className={scenarioId === scenario.id ? "is-active" : ""} onClick={() => selectScenario(scenario)} disabled={running} key={scenario.id}>{scenario.label}</button>)}</div>
        <div className="adops-case-state"><CheckCircle2 /><span><strong>{activeScenario.label}专属方案已加载</strong><small>策略、预算口径、素材、计划结构和异常规则将随案例同步切换</small></span></div>
        <div className="adops-fields adops-fields-rich">
          <label className="span-2"><span>品牌 / 产品</span><input value={product} onChange={(event) => setProduct(event.target.value)} disabled={running} /></label>
          <label><span>投放目标</span><select value={objective} onChange={(event) => setObjective(event.target.value)} disabled={running}><option>付费转化</option><option>曝光与首购</option><option>有效销售线索</option><option>商品成交</option><option>App拉新</option><option>品牌曝光</option><option>直播间引流</option></select></label>
          <label><span>投放周期（天）</span><input type="number" min="1" value={duration} onChange={(event) => setDuration(event.target.value)} disabled={running} /></label>
          <label><span>市场区域</span><select value={region} onChange={(event) => setRegion(event.target.value)} disabled={running}><option>中国大陆</option><option>北美</option><option>欧洲</option><option>东南亚</option><option>中东</option><option>日韩</option><option>拉美</option><option>全球市场</option></select></label>
          <label><span>目标国家 / 地区</span><input value={countries} onChange={(event) => setCountries(event.target.value)} disabled={running} /></label>
          <label><span>投放语言</span><input value={language} onChange={(event) => setLanguage(event.target.value)} disabled={running} /></label>
          <label><span>账户时区</span><select value={timezone} onChange={(event) => setTimezone(event.target.value)} disabled={running}><option>Asia/Shanghai</option><option>America/New_York</option><option>America/Los_Angeles</option><option>Europe/Berlin</option><option>Europe/London</option><option>Asia/Singapore</option><option>Asia/Tokyo</option><option>UTC</option></select></label>
          <label><span>预算币种</span><select value={currency} onChange={(event) => setCurrency(event.target.value)} disabled={running}><option>CNY</option><option>USD</option><option>EUR</option><option>GBP</option><option>JPY</option><option>SGD</option></select></label>
          <label><span>总预算（{currencySymbol}）</span><input type="number" min="1" value={budget} onChange={(event) => setBudget(event.target.value)} disabled={running} /></label>
          <label><span>{casePlan.valueLabel}（{currencySymbol}）</span><input type="number" min="1" value={price} onChange={(event) => setPrice(event.target.value)} disabled={running} /></label>
          <label><span>目标{casePlan.unitLabel}（{currencySymbol}）</span><input type="number" min="0.1" step="0.1" value={targetCost} onChange={(event) => setTargetCost(event.target.value)} disabled={running} /></label>
          <label><span>{casePlan.goalLabel}</span><input type="number" min="0.1" step="0.1" value={goal} onChange={(event) => setGoal(event.target.value)} disabled={running} /></label>
          <label className="span-4"><span>目标用户</span><textarea value={audience} onChange={(event) => setAudience(event.target.value)} disabled={running} /></label>
        </div>
        <div className="adops-market-context"><span><MapPinned /><strong>{countries}</strong><small>{region}</small></span><span><Languages /><strong>{language}</strong><small>素材与落地页语言</small></span><span><Coins /><strong>{currency}</strong><small>账户结算币种</small></span><span><Clock3 /><strong>{timezone}</strong><small>指标统一时区</small></span></div>
        <div className="adops-platform-picker"><span>投放平台 · {marketMode === "china" ? "中国平台" : marketMode === "overseas" ? "海外平台" : "全球平台连接器"}</span><div>{availablePlatforms.map((platform) => <button type="button" className={selectedPlatforms.includes(platform) ? "is-selected" : ""} onClick={() => togglePlatform(platform)} disabled={running} key={platform}>{selectedPlatforms.includes(platform) ? <Check /> : null}{platform}</button>)}</div></div>
        <div className="adops-upload-row"><div><FileSpreadsheet /><span><strong>历史投放报表</strong><small>支持CSV / XLSX / XLS，数据仅用于本次本地演示分析</small></span></div>{upload ? <div className="adops-file-ready"><span>{upload.name}<small>{upload.size} · {upload.rows ? `${upload.rows.toLocaleString()}条` : "待解析字段"}</small></span><button type="button" onClick={() => setUpload(null)} aria-label="移除文件"><X /></button></div> : <label className="adops-upload-button"><Upload />上传报表<input type="file" accept=".csv,.xlsx,.xls" onChange={handleFile} /></label>}</div>
        {upload ? <div className="adops-data-preview"><Database /><span><strong>Analytics Agent预检完成</strong>{upload.message}</span></div> : null}
        <button className="adops-primary-action" type="button" onClick={runAnalysis} disabled={running || !product.trim() || selectedPlatforms.length === 0}>{running ? <LoaderCircle className="spin" /> : <WandSparkles />}{running ? "Supervisor正在编排任务" : "交给Supervisor分析与路由"}</button>
      </section>

      <section className="adops-pipeline" ref={pipelineRef} aria-live="polite">
        <div className="adops-section-title"><span>02 / GLOBAL ORCHESTRATION</span><h2>Supervisor任务编排</h2></div><p className="adops-section-intro">展示任务路由、专业Agent的动作摘要与交接结果；Audience和Analytics属于并行分析阶段。</p>
        <div className="adops-route-map"><span><Route />Supervisor</span><i>ROUTE</i><span><Users />Audience</span><b>+</b><span><Activity />Analytics</span><i>MERGE</i><span><Brain />Strategy</span><i>HANDOFF</i><span><Coins />Budget</span><i>REVIEW</i><span><ClipboardCheck />Human</span></div>
        <div className="adops-agent-list adops-agent-list-v2">{AGENTS.map((agent) => { const state = agentState[agent.id]; const Icon = agent.icon; return <article className={`adops-agent-card is-${state.status} accent-${agent.accent}`} key={agent.id}><div className="adops-agent-icon">{state.status === "running" ? <LoaderCircle className="spin" /> : state.status === "done" ? <CheckCircle2 /> : <Icon />}</div><div className="adops-agent-content"><div><strong>{agent.name}</strong><span>{agent.role}</span></div>{state.visibleLogs > 0 ? <ul>{agent.logs.slice(0, state.visibleLogs).map((log, index) => <li key={index}><Check />{log}</li>)}</ul> : <p className="adops-agent-waiting">等待任务</p>}{state.status === "done" ? <div className="adops-decision"><p>{agentOutput(agent.id)}</p><div><span>依据：{agent.basis}</span><strong>置信度 {agent.id === "strategy" ? casePlan.confidence : agent.confidence}%</strong></div></div> : null}</div></article>; })}</div>
        {approvalPending ? <div className="adops-approval"><div className="adops-approval-head"><ClipboardCheck /><span><strong>Human Review · {reviewLabel}等待审核</strong><small>市场、语言、指标口径、20%机动预算和执行边界确认后，才生成最终方案</small></span><i>HUMAN IN THE LOOP</i></div><div className="adops-review-checks"><span><Check />市场：{countries}</span><span><Check />指标：{casePlan.unitLabel}</span><span><Check />执行预算：80%</span><span><Check />机动预算：20%</span></div><div className="adops-approval-plan">{platformPlan.map((item) => <article key={item.name}><span>{item.name}</span><strong>{item.ratio.toFixed(1)}% · {currencySymbol}{item.amount.toLocaleString()}</strong><small>{item.role}</small></article>)}<article className="is-reserve"><span>机动预算</span><strong>20.0% · {currencySymbol}{reserveBudget.toLocaleString()}</strong><small>仅在Human Review批准后启用</small></article></div><div className="adops-approval-actions"><button type="button" onClick={() => setBudget(String(Math.round(safeBudget * 0.9)))}><CircleDollarSign />预算降低10%</button><button type="button" onClick={runAnalysis}><RefreshCw />重新路由</button><button type="button" className="approve" onClick={approveStrategy}><CheckCircle2 />批准{reviewLabel}</button></div></div> : null}
      </section>

      {showDashboard ? <section className="adops-dashboard adops-results" ref={dashboardRef}>
        <div className="adops-result-head"><div className="adops-section-title"><span>03 / CASE-SPECIFIC DECISION OUTPUT</span><h2>{product} · {countries}投放方案</h2></div><button type="button" onClick={copyPlan}>{copied ? <Check /> : <Copy />}{copied ? "已复制" : "复制方案JSON"}</button></div>
        <div className="adops-simulation-note"><AlertTriangle /><span><strong>模拟预测</strong>以下数据用于作品体验，不代表真实投放承诺；上线后需结合广告账户与实际市场数据持续校准。</span></div>
        <div className="adops-global-summary"><span><Globe2 /><strong>{region}</strong><small>{countries}</small></span><span><Languages /><strong>{language}</strong><small>投放语言</small></span><span><Coins /><strong>{currency}</strong><small>结算币种</small></span><span><Clock3 /><strong>{timezone}</strong><small>统一报表时区</small></span></div>
        <div className="adops-metrics adops-metrics-v2"><article><TrendingUp /><span>{casePlan.primaryKpiLabel}</span><strong>{casePlan.primaryKpiValue}</strong><small>{casePlan.primaryKpiTarget}</small></article><article><Wallet /><span>首轮执行预算</span><strong>{currencySymbol}{executionBudget.toLocaleString()}</strong><small>机动预算 {currencySymbol}{reserveBudget.toLocaleString()} · 20%</small><div><i style={{ width: "80%" }} /></div></article><article><Target /><span>{casePlan.forecastLabel}</span><strong>{totalForecast.toLocaleString()}</strong><small>{duration}天 · 按{casePlan.unitLabel}统一计算</small></article><article><Gauge /><span>方案置信度</span><strong>{casePlan.confidence}%</strong><small>策略、预算和指标已按案例联动</small></article></div>
        <div className="adops-result-tabs" role="tablist">{([['overview','策略与预算'],['creative','素材方案'],['structure','计划结构'],['monitor','监控与异常']] as [ResultTab,string][]).map(([id,label]) => <button type="button" role="tab" aria-selected={resultTab === id} className={resultTab === id ? "is-active" : ""} onClick={() => setResultTab(id)} key={id}>{label}</button>)}</div>

        {resultTab === "overview" ? <div className="adops-tab-panel"><div className="adops-strategy-summary"><article><Target /><span><strong>{casePlan.strategyTitle}</strong><small>{casePlan.strategy}</small></span></article><article><Users /><span><strong>本地化受众策略</strong><small>{casePlan.audienceStrategy}</small></span></article></div><div className="adops-budget-note"><Coins /><span><strong>预算分配规则</strong><small>首轮只分配80%预算，剩余20%作为机动预算；比例由当前案例的目标、平台角色和阶段权重计算。</small></span></div><div className="adops-budget-table"><div className="table-head"><span>平台</span><span>预算</span><span>渠道角色</span><span>预估{casePlan.unitLabel}</span><span>{casePlan.forecastLabel}</span></div>{platformPlan.map((item) => <div className="table-row" key={item.name}><strong><i style={{ background: item.color }} />{item.name}</strong><span>{currencySymbol}{item.amount.toLocaleString()} · {item.ratio.toFixed(1)}%</span><span>{item.role}</span><span>{currencySymbol}{item.unitCost.toLocaleString()}</span><span>{item.forecast.toLocaleString()}</span></div>)}<div className="table-row is-reserve"><strong><i />机动预算</strong><span>{currencySymbol}{reserveBudget.toLocaleString()} · 20.0%</span><span>止损、补量或机会预算</span><span>—</span><span>待审批</span></div></div><article className="adops-chart-card adops-chart-wide"><h3>平台执行预算 · {currency}（不含20%机动预算）</h3><div><ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 820, height: 260 }}><BarChart data={platformPlan} margin={{ left: -6 }}><CartesianGrid strokeDasharray="3 3" stroke="#253047" vertical={false} /><XAxis dataKey="name" stroke="#7e8ca6" fontSize={11} tickLine={false} axisLine={false} /><YAxis stroke="#7e8ca6" fontSize={10} tickLine={false} axisLine={false} /><Tooltip contentStyle={{ background: "#111827", border: "1px solid #334155", borderRadius: 10, fontSize: 12 }} labelStyle={{ color: "#e2e8f0" }} /><Bar name={`预算（${currency}）`} dataKey="amount" fill="#8b5cf6" radius={[4,4,0,0]} /></BarChart></ResponsiveContainer></div></article></div> : null}

        {resultTab === "creative" ? <div className="adops-tab-panel"><div className="adops-localization-note"><Languages /><span><strong>{activeScenario.label} · 本地化素材规则</strong><small>{casePlan.localizationRule}</small></span></div><div className="adops-creative-grid">{casePlan.creatives.map((item, index) => <article key={item.type}><div><span>CREATIVE 0{index + 1}</span><i>{item.type}</i></div><h3>{item.title}</h3><p>{item.copy}</p><dl><div><dt>适配平台</dt><dd>{item.platforms}</dd></div><div><dt>素材形式</dt><dd>{item.format}</dd></div><div><dt>CTA</dt><dd>{item.cta}</dd></div><div><dt>IMAGE / VIDEO PROMPT</dt><dd><code>{item.prompt}</code></dd></div><div><dt>推荐工具</dt><dd><strong>{item.tool}</strong></dd></div></dl></article>)}</div></div> : null}

        {resultTab === "structure" ? <div className="adops-tab-panel adops-structure-panel"><div className="adops-campaign-tree"><div><Network /><strong>{marketMode === "china" ? "国内任务" : marketMode === "global" ? "全球联动任务" : "海外任务"}：{product}</strong><span>{casePlan.countrySplit} · {objective} · 执行预算{currencySymbol}{executionBudget.toLocaleString()}</span></div>{platformPlan.map((item, index) => <article key={item.name}><i /><div><strong>Campaign · {item.name}</strong><span>{casePlan.phases[index % casePlan.phases.length]} · {item.role}</span><small><b>Ad Set</b> · {casePlan.audienceTiers[index % casePlan.audienceTiers.length]} · {language}<br /><b>Ad</b> · {casePlan.creatives[index % casePlan.creatives.length].type} · {casePlan.creatives[index % casePlan.creatives.length].format}</small></div><em>预算 {currencySymbol}{item.amount.toLocaleString()}<br />{casePlan.unitLabel}止损 {currencySymbol}{(item.unitCost * 1.25).toFixed(item.unitCost < 10 ? 1 : 0)}</em></article>)}</div><div className="adops-rules"><h3><ShieldCheck />{casePlan.boundaryTitle}</h3><ul>{casePlan.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul></div></div> : null}

        {resultTab === "monitor" ? <div className="adops-tab-panel"><div className="adops-anomaly-grid">{casePlan.anomalies.map((item) => <article className={`is-${item.level}`} key={item.title}><AlertTriangle /><span><i>{item.source}</i><strong>{item.title}</strong><small>{item.detail}</small><em>{item.action}</em></span></article>)}</div><div className="adops-monitor-rules"><h3><Activity />Analytics Agent · {activeScenario.label}诊断规则</h3><div>{casePlan.monitorItems.map(([label, value]) => <span key={label}>{label}<strong>{value}</strong></span>)}</div></div></div> : null}

        <div className="adops-command-center"><div><MessageSquareText /><span><strong>交给Supervisor继续调整</strong><small>Supervisor识别修改意图，只路由给受影响的专业Agent</small></span></div><div className="adops-command-chips">{["切换到美国市场","增加Google Ads",`预算调整为30000 ${currency}`,"目标ROI调整为4.0","重新生成3组本地化素材"].map((item) => <button type="button" onClick={() => applyCommand(item)} key={item}>{item}</button>)}</div><div className="adops-command-input"><input value={command} onChange={(event) => setCommand(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") applyCommand(); }} placeholder="输入调整要求，例如：改为欧洲市场并使用EUR" /><button type="button" onClick={() => applyCommand()}><Send />交给Supervisor</button></div>{commandFeedback ? <p><CheckCircle2 />{commandFeedback}</p> : null}</div>
      </section> : null}

      <section className="adops-demo-cases"><div className="adops-section-title"><span>04 / GLOBAL CASE LIBRARY</span><h2>6个国内与海外业务案例</h2></div><div>{SCENARIOS.map((scenario, index) => <button type="button" onClick={() => { selectScenario(scenario); window.scrollTo({ top: 0, behavior: "smooth" }); }} key={scenario.id}><span>0{index + 1}</span><strong>{scenario.label}</strong><small>{scenario.product}</small><ChevronRight /></button>)}</div></section>
    </section>
  </main>;
}
