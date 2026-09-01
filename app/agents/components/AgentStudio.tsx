"use client";

import { FormEvent, ReactNode, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Copy,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const apiBaseUrl = (process.env.NEXT_PUBLIC_AGENT_API_URL ?? "").replace(/\/$/, "");

type Variant = "xhs" | "ads";
type Status = "idle" | "loading" | "success" | "error";
type AnyResult = Record<string, unknown>;

type AgentStudioProps = {
  variant: Variant;
};

const agentCopy = {
  xhs: {
    eyebrow: "CONTENT AGENT / LIVE DEMO",
    title: "把一个主题，变成一篇可发布、可复盘的小红书笔记。",
    description: "输入账号定位、内容主题和目标，Agent 将依次完成受众判断、标题设计、正文组织、图文分页与发布建议。",
    model: "DeepSeek V4 Flash",
    endpoint: "/api/xhs",
    color: "studio-coral",
    steps: ["理解需求", "拆解角度", "生成笔记", "规划图文", "发布建议", "质量检查"],
  },
  ads: {
    eyebrow: "ADPILOT / LIVE DEMO",
    title: "从投放简报到预算、素材与优化规则。",
    description: "输入产品、目标、预算与历史数据，Agent 先计算关键指标，再生成可解释的投放策略和下一步动作。",
    model: "DeepSeek V4 Pro",
    endpoint: "/api/ads",
    color: "studio-violet",
    steps: ["校验简报", "计算指标", "拆分人群", "分配预算", "规划素材", "生成规则"],
  },
} as const;

const xhsInitial = {
  topic: "我决定用100天，把自己的睡眠重新养一遍",
  positioning: "记录普通上班族改善睡眠的真实过程",
  audience: "长期晚睡、白天疲惫，但不知道从哪里开始改变的年轻职场人",
  goal: "互动与关注",
  style: "真实克制",
  format: "挑战记录",
  historicalData: "",
};

const adsInitial = {
  product: "一款面向年轻职场人的睡眠改善训练营",
  platform: "小红书信息流",
  objective: "获取有效线索",
  audience: "22—35岁、一二线城市、长期晚睡和白天疲惫的职场人",
  budget: "30000",
  period: "14天",
  averageOrderValue: "699",
  historicalData: "计划A：消耗4200，展现180000，点击3600，线索84，成交18，成交金额12582",
};

function createDemoResult(variant: Variant, form: Record<string, string>): AnyResult {
  if (variant === "xhs") {
    return {
      positioning: {
        audience: form.audience,
        painPoint: "想早点睡，却总在压力、手机和反复失败之间消耗意志力。",
        contentAngle: "不讲自律神话，以100天真实实验记录睡眠如何被一点点养回来。",
      },
      titles: [
        { text: "我决定用100天，把自己的睡眠重新养一遍", score: 94, reason: "目标清楚，具备持续追更感" },
        { text: "睡不好以后，我不再逼自己立刻早睡", score: 89, reason: "反常识开头，能承接真实经验" },
        { text: "这是我重新学会睡觉的第1天", score: 86, reason: "低门槛、强系列感" },
        { text: "明明很困，为什么我还是不肯睡", score: 83, reason: "用具体矛盾触发目标用户共鸣" },
        { text: "先别急着早睡，记录7天再说", score: 81, reason: "给出低压力动作，具备收藏价值" },
      ],
      body: `我不是突然想通了，也不是买到了一件助眠神器。\n\n只是有一天发现，睡不好已经开始影响白天的情绪、工作和判断。\n\n所以我准备花100天，重新观察自己的睡眠：几点放下手机、什么时候真正困、白天为什么疲惫，以及哪些方法对我真的有用。\n\n第一阶段我不要求自己立刻早睡，只做一件事：记录。\n\n如果你也总在“今晚一定早睡”和凌晨后悔之间反复，可以一起开始。`,
      visualGuide: {
        artDirection: "3:4竖版，深靛蓝、薰衣草紫、月光蓝与暖米白；柔和编辑插画与轻微水粉颗粒；同一位年轻职场人贯穿全篇，人物服装和卧室陈设保持一致；上方或左侧预留中文排版空间。",
        negativePrompt: "no text, no Chinese characters, no watermark, no logo, no extra fingers, no extra limbs, no distorted anatomy, no plastic skin, no harsh clinical imagery, no clutter, no oversaturated neon colors",
        layoutNote: "AI只生成无字背景图；中文标题、正文和页码在黄油相机、Canva或Figma中后期叠加，避免乱码。",
      },
      carousel: [
        {
          page: 1,
          purpose: "封面：建立100天系列与核心冲突",
          headline: "用100天，把睡眠重新养一遍",
          content: "不追求一夜改变，从记录开始，观察哪些方法真的适合自己。",
          overlayCopy: "主标题：用100天，把睡眠重新养一遍\n系列标：100天睡眠实验 · DAY 01",
          visualDirection: "人物坐在床沿，手机已经扣在床头柜上；月光从右侧进入，左上方大面积留白。",
          imagePrompt: "3:4 vertical editorial illustration, a tired young Chinese office worker sitting quietly on the edge of a neatly made bed at night, smartphone placed face down on a bedside table, soft moonlight entering from the right, deep indigo and muted lavender palette with warm cream accents, gentle gouache texture, subtle paper grain, calm reflective mood, clean composition, large negative space in the upper left for later typography, consistent bedroom details, no text, no letters, no watermark",
          recommendedTool: "Midjourney",
          recommendedModel: "V8.2",
          toolReason: "适合完成有情绪张力的封面构图，并通过风格参考保持系列一致性。",
        },
        {
          page: 2,
          purpose: "共鸣：呈现睡不好对第二天的真实影响",
          headline: "不是只有困，是整个人都被拖慢",
          content: "开会走神、情绪变急、判断变慢；晚上又靠刷手机补偿白天。",
          overlayCopy: "不是只有困\n是整个人都被拖慢",
          visualDirection: "清晨办公桌场景，人物盯着屏幕却无法集中，咖啡与未完成清单作为细节。",
          imagePrompt: "3:4 vertical soft editorial illustration, the same young Chinese office worker at a morning desk staring unfocused at a laptop, unfinished checklist and half-cold coffee nearby, slightly slumped posture, pale morning window light, muted moon blue and warm gray palette, gentle gouache paint, rounded shapes, restrained fatigue rather than despair, balanced composition with clear blank area at top, no text, no letters, no watermark",
          recommendedTool: "Ideogram",
          recommendedModel: "4.0",
          toolReason: "提示词遵循度高，适合准确呈现办公桌、咖啡和清单等多元素场景。",
        },
        {
          page: 3,
          purpose: "转折：降低行动门槛",
          headline: "第一阶段，我不逼自己早睡",
          content: "连续7天只记录，不评价、不补救，也不因为一次晚睡否定自己。",
          overlayCopy: "先别逼自己早睡\n只记录7天",
          visualDirection: "床边手账特写，画面出现7个留白记录格，但不生成任何文字。",
          imagePrompt: "3:4 vertical design-led illustration, close-up of an open sleep journal beside a bed, seven clean empty tracking boxes represented only by simple blank shapes, pencil, small clock and folded blanket, warm bedside lamp against deep indigo shadows, precise organized layout, soft tactile paper texture, generous negative space, calm low-pressure mood, absolutely no text, no numbers, no symbols, no watermark",
          recommendedTool: "Recraft",
          recommendedModel: "V4",
          toolReason: "更适合规则清晰的版式与留白控制，方便后期叠加7天记录内容。",
        },
        {
          page: 4,
          purpose: "方法：说明每天记录什么",
          headline: "每天只记4件事",
          content: "上床时间、放下手机时间、真正入睡体感、第二天精神状态。",
          overlayCopy: "每天只记4件事\n①上床 ②手机 ③入睡 ④状态",
          visualDirection: "四格卡片式静物：床、手机、月亮、清晨人物，统一图标化语言。",
          imagePrompt: "3:4 vertical four-panel editorial illustration with equal clean sections, simple visual objects only: neatly made bed, face-down smartphone, crescent moon above pillow, refreshed person near a morning window, coherent deep indigo lavender and cream palette, minimal vector-gouache hybrid style, crisp spacing, strong hierarchy, blank margin for overlay copy, no text, no numerals, no letters, no watermark",
          recommendedTool: "Recraft",
          recommendedModel: "V4",
          toolReason: "适合四格信息图的精确分区与统一图形语言。",
        },
        {
          page: 5,
          purpose: "解释：建立实验意识而非结果承诺",
          headline: "我想验证的，不是一个万能方法",
          content: "而是找出手机、压力、环境和作息里，真正影响我的变量。",
          overlayCopy: "不找万能方法\n只找真正影响我的变量",
          visualDirection: "人物面前漂浮四个柔和视觉线索，构成可观察变量而非医疗诊断。",
          imagePrompt: "3:4 vertical conceptual editorial illustration, the same young Chinese office worker calmly observing four floating visual motifs around a bed: smartphone glow, tangled thought cloud, curtain with moonlight, small bedside clock, soft dreamlike but structured composition, deep indigo and lavender with warm cream highlights, painterly gouache grain, clear central focus, negative space on the upper right, no medical imagery, no text, no watermark",
          recommendedTool: "Midjourney",
          recommendedModel: "V8.2",
          toolReason: "适合把抽象变量转化为统一、具有叙事感的视觉隐喻。",
        },
        {
          page: 6,
          purpose: "总结：给出可保存的第一周行动清单",
          headline: "第一周，只完成这份清单",
          content: "不设提前入睡目标；如实记录；每天早上补充感受；第7天再回看规律。",
          overlayCopy: "第一周行动清单\n记录，不评判\n第7天再复盘",
          visualDirection: "简洁清单卡放在枕边，四个圆形勾选位保持空白，底部预留总结区域。",
          imagePrompt: "3:4 vertical clean checklist-style editorial illustration, a blank cream paper card resting beside an indigo pillow, four empty circular check spaces with no symbols, pencil and soft moonlit fabric folds, precise grid, high readability, muted lavender and warm cream color system, tactile paper grain, large clean lower area for later Chinese layout, no text, no checkmarks, no letters, no watermark",
          recommendedTool: "Recraft",
          recommendedModel: "V4",
          toolReason: "适合制作可收藏的清单底图，并精确控制空白与排版位置。",
        },
        {
          page: 7,
          purpose: "互动：提出低压力问题并预告下一篇",
          headline: "如果一起开始，你最想先记录什么？",
          content: "下一篇会公开我的7天睡眠记录表，以及第一次复盘发现。",
          overlayCopy: "你最想先改变哪一个？\n手机 / 入睡 / 夜醒 / 作息",
          visualDirection: "人物在窗边合上手账，远处天色由深夜过渡到微亮，形成温和的继续感。",
          imagePrompt: "3:4 vertical hopeful editorial illustration, the same young Chinese office worker closing a journal beside a bedroom window, night sky slowly transitioning toward early dawn, soft moon blue and muted lavender fading into warm cream, gentle gouache texture, quiet sense of continuation, subject placed in lower right with generous blank space on the left for poll options, no text, no letters, no watermark",
          recommendedTool: "Midjourney",
          recommendedModel: "V8.2",
          toolReason: "擅长表现夜色过渡与温和情绪，适合作为系列收束和下一篇预告。",
        },
      ],
      hashtags: ["#睡眠改善", "#早睡计划", "#100天挑战", "#职场人自救", "#真实记录", "#睡眠日记", "#年轻职场人"],
      poll: { question: "你目前最大的睡眠问题是什么？", options: ["放不下手机", "躺下睡不着", "容易醒", "作息不规律"] },
      publishTime: "推荐：下一个工作日21:30；备选测试：12:30或22:20。发布前30分钟检查封面与首屏，发布后30分钟集中回复第一批评论，24小时记录完整数据。",
      review: ["24小时记录曝光与封面点击", "观察收藏/点赞比判断实用价值", "用评论中的高频问题决定第2篇主题"],
    };
  }

  return {
    summary: `围绕“${form.product}”进行14天冷启动，以有效线索为核心目标，先验证人群与素材，再逐步放量。`,
    calculatedMetrics: {
      ctr: "2.00%",
      cpc: "¥1.17",
      cvr: "2.33%",
      cpa: "¥50.00",
      roas: "3.00",
    },
    audiences: [
      { name: "核心问题人群", share: "50%", description: form.audience },
      { name: "内容互动人群", share: "30%", description: "近30天互动过失眠、早睡、情绪恢复内容的人群" },
      { name: "相似扩展人群", share: "20%", description: "基于有效线索与高意向用户建立相似人群" },
    ],
    budgetPlan: [
      { phase: "第1—3天", amount: "¥6,000", purpose: "6组人群×素材组合，小预算探索" },
      { phase: "第4—7天", amount: "¥9,000", purpose: "保留前40%组合，补充素材变量" },
      { phase: "第8—14天", amount: "¥15,000", purpose: "向稳定计划放量，保留20%探索预算" },
    ],
    creativePlan: [
      { angle: "问题共鸣", example: "不是不想早睡，是大脑下班后还停不下来" },
      { angle: "过程记录", example: "一个普通职场人的14天睡眠实验" },
      { angle: "方法价值", example: "不靠意志力，从睡眠记录找到真正的失眠触发点" },
    ],
    stopLossRules: [
      "单素材消耗达到目标CPA的1.5倍且无有效线索时暂停。",
      "CTR低于账户基线20%时先更换封面与开头，不直接扩大人群。",
      "点击正常但转化下降时优先检查落地页、承诺一致性与表单阻力。",
    ],
    scaleRules: [
      "连续两天CPA低于目标且线索质量合格，每次增加预算不超过20%。",
      "放量后观察完整转化周期，避免只根据当日数据频繁调整。",
    ],
    nextActions: ["确认目标CPA与线索判定口径", "准备至少6组差异化素材", "建立每日诊断表", "第3天完成人群×素材淘汰"],
    risks: ["历史数据样本较少，ROAS暂不适合作为唯一放量依据", "睡眠内容需避免医疗效果承诺", "当前方案不连接真实广告账户，预算调整需人工确认"],
  };
}

function Label({ children, hint }: { children: ReactNode; hint?: string }) {
  return <label className="studio-label"><span>{children}</span>{hint ? <small>{hint}</small> : null}</label>;
}

function ResultBlock({ title, children, wide = false }: { title: string; children: ReactNode; wide?: boolean }) {
  return <section className={`result-block${wide ? " result-wide" : ""}`}><h3>{title}</h3>{children}</section>;
}

function StringList({ items }: { items: unknown }) {
  if (!Array.isArray(items)) return null;
  return <ul className="result-list">{items.map((item, index) => <li key={`${String(item)}-${index}`}><Check />{String(item)}</li>)}</ul>;
}

function XhsResult({ result }: { result: AnyResult }) {
  const positioning = (result.positioning ?? {}) as Record<string, unknown>;
  const titles = Array.isArray(result.titles) ? result.titles as Array<Record<string, unknown>> : [];
  const visualGuide = (result.visualGuide ?? result.visual_guide ?? {}) as Record<string, unknown>;
  const carousel = Array.isArray(result.carousel) ? result.carousel as Array<Record<string, unknown>> : [];
  const poll = (result.poll ?? {}) as Record<string, unknown>;
  return <div className="result-grid">
    <ResultBlock title="内容判断">
      <dl className="result-definition">
        <div><dt>目标用户</dt><dd>{String(positioning.audience ?? "—")}</dd></div>
        <div><dt>核心痛点</dt><dd>{String(positioning.painPoint ?? positioning.pain_point ?? "—")}</dd></div>
        <div><dt>内容角度</dt><dd>{String(positioning.contentAngle ?? positioning.content_angle ?? "—")}</dd></div>
      </dl>
    </ResultBlock>
    <ResultBlock title="标题候选">
      <div className="title-ranking">{titles.map((item, index) => <div key={index}><strong>{String(index + 1).padStart(2, "0")}</strong><span>{String(item.text ?? "")}</span><small>推荐指数 {String(item.score ?? "—")} · {String(item.reason ?? "")}</small></div>)}</div>
    </ResultBlock>
    <ResultBlock title="完整正文" wide><p className="note-body">{String(result.body ?? "")}</p></ResultBlock>
    <ResultBlock title="共享视觉规范" wide>
      <dl className="visual-guide">
        <div><dt>整体画风</dt><dd>{String(visualGuide.artDirection ?? visualGuide.art_direction ?? "—")}</dd></div>
        <div><dt>通用负面词</dt><dd>{String(visualGuide.negativePrompt ?? visualGuide.negative_prompt ?? "—")}</dd></div>
        <div><dt>排版说明</dt><dd>{String(visualGuide.layoutNote ?? visualGuide.layout_note ?? "—")}</dd></div>
      </dl>
    </ResultBlock>
    <ResultBlock title="图文分页 · 逐页 Prompt" wide>
      <div className="carousel-plan">{carousel.map((item, index) => <article key={index}>
        <div className="carousel-page-heading"><span>PAGE {String(item.page ?? index + 1).padStart(2, "0")}</span><small>{String(item.purpose ?? "")}</small></div>
        <h4>{String(item.headline ?? "")}</h4>
        <p>{String(item.content ?? "")}</p>
        <dl>
          <div><dt>叠字文案</dt><dd>{String(item.overlayCopy ?? item.overlay_copy ?? "—")}</dd></div>
          <div><dt>画面方向</dt><dd>{String(item.visualDirection ?? item.visual_direction ?? "—")}</dd></div>
        </dl>
        <div className="prompt-box"><span>IMAGE PROMPT</span><code>{String(item.imagePrompt ?? item.image_prompt ?? "—")}</code></div>
        <div className="prompt-tool"><strong>{String(item.recommendedTool ?? item.recommended_tool ?? "—")}</strong><span>{String(item.recommendedModel ?? item.recommended_model ?? "—")}</span><p>{String(item.toolReason ?? item.tool_reason ?? "")}</p></div>
      </article>)}</div>
    </ResultBlock>
    <ResultBlock title="发布设置">
      <p className="result-paragraph">{String(result.publishTime ?? result.publish_time ?? "—")}</p>
      <div className="tag-line">{Array.isArray(result.hashtags) ? result.hashtags.map((tag) => <span key={String(tag)}>{String(tag)}</span>) : null}</div>
    </ResultBlock>
    <ResultBlock title="互动与复盘">
      <strong className="poll-question">{String(poll.question ?? "—")}</strong>
      <div className="poll-options">{Array.isArray(poll.options) ? poll.options.map((option) => <span key={String(option)}>{String(option)}</span>) : null}</div>
      <StringList items={result.review} />
    </ResultBlock>
  </div>;
}

function AdsResult({ result }: { result: AnyResult }) {
  const metrics = (result.calculatedMetrics ?? result.calculated_metrics ?? {}) as Record<string, unknown>;
  const audiences = Array.isArray(result.audiences) ? result.audiences as Array<Record<string, unknown>> : [];
  const budgets = Array.isArray(result.budgetPlan ?? result.budget_plan) ? (result.budgetPlan ?? result.budget_plan) as Array<Record<string, unknown>> : [];
  const creatives = Array.isArray(result.creativePlan ?? result.creative_plan) ? (result.creativePlan ?? result.creative_plan) as Array<Record<string, unknown>> : [];
  return <div className="result-grid">
    <ResultBlock title="策略摘要" wide><p className="strategy-summary">{String(result.summary ?? "")}</p></ResultBlock>
    <ResultBlock title="历史指标">
      <div className="metric-strip">{Object.entries(metrics).map(([key, value]) => <div key={key}><span>{key.toUpperCase()}</span><strong>{String(value)}</strong></div>)}</div>
    </ResultBlock>
    <ResultBlock title="人群分层">
      <div className="audience-list">{audiences.map((item, index) => <article key={index}><strong>{String(item.share ?? "")}</strong><div><span>{String(item.name ?? "")}</span><p>{String(item.description ?? "")}</p></div></article>)}</div>
    </ResultBlock>
    <ResultBlock title="预算节奏" wide>
      <div className="budget-table">{budgets.map((item, index) => <article key={index}><span>{String(item.phase ?? "")}</span><strong>{String(item.amount ?? "")}</strong><p>{String(item.purpose ?? "")}</p></article>)}</div>
    </ResultBlock>
    <ResultBlock title="素材矩阵" wide>
      <div className="creative-grid">{creatives.map((item, index) => <article key={index}><span>0{index + 1}</span><strong>{String(item.angle ?? "")}</strong><p>{String(item.example ?? "")}</p></article>)}</div>
    </ResultBlock>
    <ResultBlock title="止损与放量规则"><StringList items={result.stopLossRules ?? result.stop_loss_rules} /><StringList items={result.scaleRules ?? result.scale_rules} /></ResultBlock>
    <ResultBlock title="风险与下一步"><StringList items={result.risks} /><StringList items={result.nextActions ?? result.next_actions} /></ResultBlock>
  </div>;
}

export default function AgentStudio({ variant }: AgentStudioProps) {
  const config = agentCopy[variant];
  const initial = variant === "xhs" ? xhsInitial : adsInitial;
  const [form, setForm] = useState<Record<string, string>>(initial);
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<AnyResult | null>(null);
  const [error, setError] = useState("");
  const [isDemo, setIsDemo] = useState(!apiBaseUrl);
  const [copied, setCopied] = useState(false);
  const outputRef = useRef<HTMLElement>(null);
  const progress = useMemo(() => status === "loading" ? config.steps : [], [config.steps, status]);

  useEffect(() => {
    if (status === "idle") return;
    const frame = window.requestAnimationFrame(() => {
      outputRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [status]);

  function updateField(key: string, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function reset() {
    setForm(initial);
    setResult(null);
    setError("");
    setStatus("idle");
    setCopied(false);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setError("");
    setResult(null);
    setCopied(false);

    if (!apiBaseUrl) {
      window.setTimeout(() => {
        setResult(createDemoResult(variant, form));
        setIsDemo(true);
        setStatus("success");
      }, 1350);
      return;
    }

    try {
      const response = await fetch(`${apiBaseUrl}${config.endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json() as { data?: AnyResult; error?: string; mode?: string };
      if (!response.ok || !payload.data) throw new Error(payload.error || "Agent暂时无法完成本次生成");
      setResult(payload.data);
      setIsDemo(payload.mode === "demo");
      setStatus("success");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "网络异常，请稍后重试");
      setStatus("error");
    }
  }

  async function copyResult() {
    if (!result) return;
    await navigator.clipboard.writeText(JSON.stringify(result, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <main className={`agent-studio ${config.color}`}>
      <header className="studio-header">
        <a href={`${basePath}/#agent`}><ArrowLeft />返回在线简历</a>
        <div className="studio-brand"><span>YH</span><strong>AGENT LAB</strong></div>
        <div className="model-chip"><i />{config.model}</div>
      </header>

      <section className="studio-hero">
        <div>
          <span className="studio-eyebrow">{config.eyebrow}</span>
          <h1>{config.title}</h1>
          <p>{config.description}</p>
        </div>
        <aside>
          <Bot />
          <span>运行边界</span>
          <p>{variant === "xhs" ? "生成内容需要人工确认后发布，不登录账号、不自动发布。" : "当前仅生成策略与诊断建议，不连接账户、不自动调整真实预算。"}</p>
        </aside>
      </section>

      <section className="studio-workspace">
        <form className="studio-form" onSubmit={submit}>
          <div className="studio-panel-heading"><span>01 / INPUT</span><h2>填写任务简报</h2><p>已放入一组可直接运行的示例，你也可以替换成自己的业务信息。</p></div>
          {variant === "xhs" ? <>
            <Label hint="必填">内容主题<input required value={form.topic} onChange={(event) => updateField("topic", event.target.value)} /></Label>
            <Label>账号定位<input value={form.positioning} onChange={(event) => updateField("positioning", event.target.value)} /></Label>
            <Label>目标用户<textarea rows={3} value={form.audience} onChange={(event) => updateField("audience", event.target.value)} /></Label>
            <div className="studio-field-grid">
              <Label>内容目标<select value={form.goal} onChange={(event) => updateField("goal", event.target.value)}><option>互动与关注</option><option>提高收藏</option><option>建立专业信任</option><option>产品转化</option></select></Label>
              <Label>表达风格<select value={form.style} onChange={(event) => updateField("style", event.target.value)}><option>真实克制</option><option>轻松口语</option><option>专业理性</option><option>温柔治愈</option></select></Label>
            </div>
            <Label>内容形式<select value={form.format} onChange={(event) => updateField("format", event.target.value)}><option>挑战记录</option><option>经验分享</option><option>知识科普</option><option>步骤清单</option></select></Label>
            <Label hint="可选">历史数据<textarea rows={3} placeholder="可粘贴过往笔记的曝光、点赞、收藏、评论等数据" value={form.historicalData} onChange={(event) => updateField("historicalData", event.target.value)} /></Label>
          </> : <>
            <Label hint="必填">产品或服务<input required value={form.product} onChange={(event) => updateField("product", event.target.value)} /></Label>
            <div className="studio-field-grid">
              <Label>投放平台<select value={form.platform} onChange={(event) => updateField("platform", event.target.value)}><option>小红书信息流</option><option>抖音信息流</option><option>微信广告</option><option>多渠道组合</option></select></Label>
              <Label>投放目标<select value={form.objective} onChange={(event) => updateField("objective", event.target.value)}><option>获取有效线索</option><option>商品成交</option><option>App下载</option><option>品牌曝光</option></select></Label>
            </div>
            <Label>目标人群<textarea rows={3} value={form.audience} onChange={(event) => updateField("audience", event.target.value)} /></Label>
            <div className="studio-field-grid studio-field-grid-3">
              <Label>总预算<input type="number" min="1" value={form.budget} onChange={(event) => updateField("budget", event.target.value)} /></Label>
              <Label>投放周期<input value={form.period} onChange={(event) => updateField("period", event.target.value)} /></Label>
              <Label>客单价<input type="number" min="0" value={form.averageOrderValue} onChange={(event) => updateField("averageOrderValue", event.target.value)} /></Label>
            </div>
            <Label hint="可选；支持自然语言或CSV行">历史投放数据<textarea rows={5} value={form.historicalData} onChange={(event) => updateField("historicalData", event.target.value)} /></Label>
          </>}
          <div className="studio-form-actions">
            <button className="run-button" type="submit" disabled={status === "loading"}>{status === "loading" ? <LoaderCircle className="spin" /> : <Sparkles />}{status === "loading" ? "Agent运行中" : "生成完整方案"}<ArrowRight /></button>
            <button className="reset-button" type="button" onClick={reset}><RotateCcw />恢复示例</button>
          </div>
          <p className="privacy-note"><ShieldCheck />输入内容只用于本次生成；演示项目不保存账号密码或广告平台凭证。</p>
        </form>

        <section className="studio-output" aria-live="polite" ref={outputRef}>
          <div className="studio-output-header">
            <div><span>02 / OUTPUT</span><h2>Agent运行结果</h2></div>
            {result ? <button type="button" onClick={copyResult}>{copied ? <Check /> : <Copy />}{copied ? "已复制" : "复制JSON"}</button> : null}
          </div>

          {status === "idle" ? <div className="output-empty"><div><Bot /></div><h3>等待任务输入</h3><p>点击“生成完整方案”，查看结构化结果和运行过程。</p><div className="empty-steps">{config.steps.map((step, index) => <span key={step}><i>0{index + 1}</i>{step}</span>)}</div></div> : null}
          {status === "loading" ? <div className="output-loading"><LoaderCircle className="spin" /><h3>正在组织工作流</h3><p>DeepSeek将按步骤完成任务，并返回可直接渲染的结构化结果。</p><div>{progress.map((step, index) => <span key={step} style={{ animationDelay: `${index * 120}ms` }}><i />{step}</span>)}</div></div> : null}
          {status === "error" ? <div className="output-error"><AlertCircle /><h3>本次运行没有完成</h3><p>{error}</p><button type="button" onClick={() => setStatus("idle")}>返回重新生成</button></div> : null}
          {status === "success" && result ? <>
            <div className="run-summary-bar"><div><Check /><span>运行完成</span></div><p>{isDemo ? "演示模式 · 配置后端地址后自动切换真实DeepSeek生成" : `${config.model} · 真实API生成`}</p></div>
            {variant === "xhs" ? <XhsResult result={result} /> : <AdsResult result={result} />}
          </> : null}
        </section>
      </section>

      <footer className="studio-footer">
        <div><BarChart3 /><span>产品设计重点</span></div>
        <p>{variant === "xhs" ? "结构化内容生产 × 发布前人工审核 × 数据复盘闭环" : "准确指标计算 × 可解释投放策略 × 预算与人工审批边界"}</p>
        <a href={`${basePath}/#projects`}>查看项目设计过程 <ArrowRight /></a>
      </footer>
    </main>
  );
}
