"use client";

import { useState } from "react";
import { Bot, ExternalLink, FlaskConical, Brain, Menu, Network, ShieldCheck, Users, X, type LucideIcon } from "lucide-react";

type Card = [title: string, description: string, Icon: LucideIcon, href?: string];

const navigation = [
  ["首页", "top"], ["关于我", "about"], ["代表项目", "projects"],
  ["联系与合作", "contact"],
];
const capabilities: Card[] = [
  ["问题定义以及思考框架", "从复杂现象中识别本质问题，以多元思维模型建立分析、判断与决策框架。", Brain, "/about/product-design/"],
  ["AI产品设计与工程化方法论", "判断 AI 何时介入业务，设计人机分工与 Agent 架构，并通过评估验证方案。", Bot, "/about/ai-agent-design/"],
];
const projects: Card[] = [
  ["LIMS 环境检测系统", "基础数据治理 · 自动化规则设计", FlaskConical, "/projects/lims/"],
  ["灵活用工交易风控系统", "设计渠道分润体系，建立风控模型", ShieldCheck, "/projects/flexible-work/"],
  ["用工风险把控系统", "用工风控模型、预警体系、跟踪处理", Users, "/projects/employment-risk/"],
];

const contactMethods = [
  { label: "微信号", value: "OptiVoyager", href: null, action: null },
  { label: "手机号", value: "15011445477", href: "tel:15011445477", action: "拨打电话" },
  { label: "邮箱", value: "OptiVoyager@foxmail.com", href: "mailto:OptiVoyager@foxmail.com", action: "发送邮件" },
] as const;

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const shell = "mx-auto w-full max-w-[1200px] px-4 sm:px-8 lg:px-12";
const panel = "rounded-2xl border border-[#dce6f3] bg-white p-5 shadow-[0_3px_14px_rgba(33,75,135,0.06)] lg:p-6";
const heading = "mb-5 text-2xl font-bold tracking-tight lg:text-3xl";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";
const cardLink = "after:absolute after:inset-0 after:rounded-2xl after:content-[''] " + focus;
const action = "inline-flex min-h-12 items-center justify-center rounded-xl border px-4 text-sm font-semibold motion-safe:transition-colors sm:px-6 " + focus;

function Cards({ items, projectLayout = false }: { items: Card[]; projectLayout?: boolean }) {
  return (
    <div className={"grid gap-4 md:grid-cols-2" + (projectLayout ? " lg:grid-cols-3" : "")}>
      {items.map(([title, description, Icon, href]) => (
        <article key={title} className={panel + (href ? " relative" : "") + (projectLayout ? " md:last:col-span-2 lg:last:col-span-1" : "")}>
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eaf2ff] text-[#235de5]">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg leading-7 font-semibold">
                {href ? <a href={`${basePath}${href}`} className={cardLink}>{title}</a> : title}
              </h3>
              <p className="mt-1 text-base leading-[27px] text-[#485a73]">{description}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function ContactMethods() {
  const [feedback, setFeedback] = useState("");

  async function copy(label: string, value: string) {
    setFeedback("");
    try {
      await navigator.clipboard.writeText(value);
      setFeedback(`已复制${label}`);
    } catch {
      setFeedback(`请选中或长按${label}后手动复制。`);
    }
  }

  const contactAction = "inline-flex min-h-11 items-center rounded-lg border px-3 text-sm font-semibold " + focus;
  return (
    <>
      <dl className="mt-4 grid gap-3 md:grid-cols-3">
        {contactMethods.map(({ label, value, href, action }) => (
          <div key={label} className="min-w-0 rounded-xl border border-[#dce6f3] bg-white p-4">
            <dt className="text-sm font-semibold text-[#485a73]">{label}</dt>
            <dd className="mt-1">
              <span className="wrap-anywhere">{value}</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {href && <a href={href} className={contactAction + " border-blue-700 bg-blue-700 !text-white hover:bg-blue-800"}>{action}</a>}
                <button type="button" onClick={() => copy(label, value)} className={contactAction + " cursor-pointer border-blue-200 text-blue-800 hover:bg-blue-50"}>复制{label}</button>
              </div>
            </dd>
          </div>
        ))}
      </dl>
      <p role="status" className={feedback ? "mt-2 text-sm text-blue-800" : "sr-only"}>{feedback}</p>
    </>
  );
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const links = navigation.map(([label, id]) => (
    <a key={id} href={"#" + id} onClick={() => setOpen(false)} className={"inline-flex min-h-11 items-center px-2 hover:text-blue-700 " + focus}>{label}</a>
  ));

  return (
    <div id="top" className="min-h-screen bg-[#f8faff] text-[#132645]">
      <header className="sticky top-0 z-30 border-b border-[#dde6f2] bg-white">
        <div className={shell + " flex min-h-16 items-center justify-between"}>
          <a href="#top" className={"inline-flex min-h-11 items-center text-xl font-bold " + focus}>杨浩</a>
          <nav aria-label="主导航" className="hidden gap-3 text-sm font-medium md:flex">{links}</nav>
          <button type="button" className={"grid size-11 place-items-center md:hidden " + focus} aria-label={open ? "关闭菜单" : "打开菜单"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        <nav id="mobile-nav" aria-label="手机导航" hidden={!open} className="border-t border-blue-100 bg-white px-4 md:hidden">
          <div className="grid">{links}</div>
        </nav>
      </header>
      <main>
        <section className="bg-linear-to-br from-[#edf5ff] via-[#e5f0ff] to-[#cfe4ff]">
          <div className={shell + " py-12 lg:py-20"}>
            <h1 className="text-4xl font-bold tracking-tight lg:text-[52px] lg:leading-[62px]">你好，我是杨浩。</h1>
            <p className="mt-3 text-lg leading-8 lg:text-2xl">产品经理 · AI 应用与 Agent 设计</p>
            <p className="mt-3 font-semibold">6 年 B 端产品经验</p>
            <p className="mt-2 max-w-prose leading-7 text-[#485a73]">
              上知行业趋势，下知体验细节，左通产品需求，右晓用户痛点。<br />
              能拆业务、建模型，也能写规则、做 Agent。<br />
              陪开发赶进度，伴测试刷 Bug，还得给 AI 出考题，看它答得靠不靠谱。
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className={action + " border-blue-700 bg-blue-700 !text-white shadow-sm hover:bg-blue-800"}>查看代表项目</a>
            </div>
          </div>
        </section>
        <div className={shell + " grid gap-12 py-10 lg:gap-16 lg:py-14"}>
          <section id="about" className="scroll-mt-20">
            <h2 className={heading}>关于我</h2>
            <Cards items={capabilities} />
          </section>
          <section id="projects" className="scroll-mt-20">
            <h2 className={heading}>代表项目</h2>
            <article className={panel + " relative mb-4 !bg-[#f0f6ff]"}>
              <h3 className="flex items-center gap-3 text-xl font-bold">
                <Network className="shrink-0 text-blue-600" aria-hidden="true" />
                <a href={basePath + "/projects/adpilot/"} className={cardLink}>AdPilot 多智能体广告投放工作台</a>
              </h3>
              <ul aria-label="项目能力" className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {["投放监测", "多 Agent 决策", "人工审批", "模拟执行"].map((step) => (
                  <li key={step} className="grid min-h-10 place-items-center rounded-lg bg-white px-2 text-center text-sm font-medium">{step}</li>
                ))}
              </ul>
              <a className={"relative z-10 mt-3 inline-flex min-h-11 items-center gap-2 !text-blue-700 hover:underline " + focus} href="https://github.com/behance691213-rgb/AdPilot" target="_blank" rel="noopener noreferrer">
                查看 GitHub 仓库 <ExternalLink size={16} aria-hidden="true" />
              </a>
            </article>
            <Cards items={projects} projectLayout />
          </section>
          <section id="contact" className="scroll-mt-20">
            <h2 className={heading}>联系与合作</h2>
            <div className={panel + " !bg-[#eaf2ff]"}>
              <p className="font-medium">欢迎交流产品设计与 AI 应用。</p>
              <ContactMethods />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
