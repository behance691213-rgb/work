"use client";

import { useState } from "react";
import { Activity, ArrowRight, Bot, Database, FlaskConical, Layers, Menu, Network, ShieldCheck, Users, X, type LucideIcon } from "lucide-react";

type Card = [title: string, description: string, Icon: LucideIcon, href?: string];

const navigation = [
  ["首页", "top"], ["关于我", "about"], ["代表项目", "projects"],
  ["新媒体运营", "operations"], ["联系与合作", "contact"],
];
const capabilities: Card[] = [
  ["产品设计与业务分析", "从业务目标出发，进行需求梳理、产品方案设计与价值落地。", Layers, "/about/product-design/"],
  ["AI 应用与 Agent 设计", "结合业务场景，探索 AI 应用落地与多智能体（Agent）协同方案。", Bot, "/about/ai-agent-design/"],
  ["新媒体运营与内容策略", "构建内容策略与运营机制，提升内容质量与账号持续表现。", Activity],
];
const projects: Card[] = [
  ["LIMS 环境检测系统", "基础数据治理 · 自动化规则设计", FlaskConical, "/projects/lims/"],
  ["灵活用工交易风控系统", "设计渠道分润体系，建立风控模型", ShieldCheck, "/projects/flexible-work/"],
  ["用工风险把控系统", "风险识别 · 预警 · 跟踪处理", Users, "/projects/employment-risk/"],
];
const operations: Card[] = [
  ["平台规则与流量扶持数据库", "跟踪创作者规范、扶持活动、审核边界和规则变化。", Database],
  ["爆款内容模型数据库", "拆解选题、封面、标题和开头，结合互动数据分析内容表现。", Layers],
  ["账号运营流程", "串联账号定位、选题、内容生产、平台适配、发布和数据复盘。", Network],
];

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const shell = "mx-auto w-full max-w-[1200px] px-4 sm:px-8 lg:px-12";
const panel = "rounded-2xl border border-[#dce6f3] bg-white p-5 shadow-[0_3px_14px_rgba(33,75,135,0.06)] lg:p-6";
const heading = "mb-5 text-2xl font-bold tracking-tight lg:text-3xl";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700";
const action = "inline-flex min-h-12 items-center justify-center rounded-xl border px-4 text-sm font-semibold motion-safe:transition-colors sm:px-6 " + focus;

function Cards({ items, wideLast = false }: { items: Card[]; wideLast?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, description, Icon, href]) => (
        <article key={title} className={panel + (href ? " relative" : "") + (wideLast ? " md:last:col-span-2 lg:last:col-span-1" : "")}>
          <div className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eaf2ff] text-[#235de5]">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg leading-7 font-semibold">
                {href ? <a href={`${basePath}${href}`} className={"after:absolute after:inset-0 after:rounded-2xl " + focus}>{title}</a> : title}
              </h3>
              <p className="mt-1 text-base leading-[27px] text-[#485a73]">{description}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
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
            <p className="mt-3 text-lg leading-8 lg:text-2xl">产品经理 · AI Agent 与新媒体运营实践</p>
            <p className="mt-3 font-semibold">6 年 B 端产品经验</p>
            <p className="mt-2 max-w-prose leading-7 text-[#485a73]">聚焦数据治理、规则引擎与风控合规，把复杂业务规则转化为可配置、可监控的产品能力。</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className={action + " border-blue-700 bg-blue-700 !text-white shadow-sm hover:bg-blue-800"}>查看代表项目</a>
              <a href="#operations" className={action + " border-blue-600 bg-white !text-blue-700 hover:bg-blue-50"}>查看运营实践</a>
            </div>
          </div>
        </section>
        <div className={shell + " grid gap-12 py-10 lg:gap-16 lg:py-14"}>
          <section id="about">
            <h2 className={heading}>关于我</h2>
            <Cards items={capabilities} />
          </section>
          <section id="projects">
            <h2 className={heading}>代表项目</h2>
            <article className={panel + " mb-4 !bg-[#f0f6ff]"}>
              <h3 className="flex items-center gap-3 text-xl font-bold"><Network className="shrink-0 text-blue-600" aria-hidden="true" />AdPilot 多智能体运营平台</h3>
              <ol className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {["平台规则", "内容分析", "选题策划", "数据复盘"].map((step) => (
                  <li key={step} className="grid min-h-10 place-items-center rounded-lg bg-white px-2 text-center text-sm font-medium">{step}</li>
                ))}
              </ol>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                <a className={"inline-flex min-h-11 items-center gap-2 !text-blue-700 hover:underline " + focus} href={basePath + "/projects/adpilot/"}>
                  查看项目详情 <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a className={"inline-flex min-h-11 items-center gap-2 !text-blue-700 hover:underline " + focus} href={basePath + "/agents/adpilot/"}>
                体验广告投放模拟原型 <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
            <Cards items={projects} wideLast />
          </section>
          <section id="operations">
            <h2 className={heading}>新媒体运营</h2>
            <Cards items={operations} />
            <a className={"mt-3 inline-flex min-h-11 items-center gap-2 !text-blue-700 hover:underline " + focus} href={basePath + "/agents/xhs/"}>
              体验小红书笔记生成模拟原型 <ArrowRight size={16} aria-hidden="true" />
            </a>
          </section>
          <section id="contact">
            <h2 className={heading}>联系与合作</h2>
            <div className={panel + " !bg-[#eaf2ff]"}>
              <p className="font-medium">欢迎交流产品设计、AI 应用与内容运营。</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
