"use client";

import { useEffect, useState } from "react";

import { Bot, ExternalLink, FlaskConical, Brain, Layers, Mail, Menu, MessageCircle, MessagesSquare, Network, Phone, ShieldCheck, Users, Workflow, X, type LucideIcon } from "lucide-react";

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

const collaborationDirections = [
  { title: "产品设计", description: "复杂业务与系统设计", Icon: Layers },
  { title: "AI 应用", description: "Agent 与工程化落地", Icon: Bot },
  { title: "业务咨询", description: "业务建模与规则体系", Icon: Workflow },
  { title: "行业交流", description: "经验分享与方法探讨", Icon: MessagesSquare },
] as const;

const contactMethods = [
  { label: "微信号", value: "OptiVoyager", href: null, action: null, Icon: MessageCircle },
  { label: "邮箱", value: "OptiVoyager@foxmail.com", href: "mailto:OptiVoyager@foxmail.com", action: "发送邮件", Icon: Mail },
  { label: "手机号", value: "15011445477", href: "tel:15011445477", action: "拨打电话", Icon: Phone },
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
  const [feedback, setFeedback] = useState<{ message: string } | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = window.setTimeout(() => setFeedback(null), 2600);
    return () => window.clearTimeout(timer);
  }, [feedback]);

  async function copy(label: string, value: string) {
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.position = "fixed";
      field.style.opacity = "0";
      field.setAttribute("readonly", "");
      document.body.appendChild(field);
      const active = document.activeElement;
      try {
        field.select();
        field.setSelectionRange(0, value.length);
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      } finally {
        field.remove();
        if (active instanceof HTMLElement) active.focus({ preventScroll: true });
      }
    }
    setFeedback({ message: copied ? `已复制${label}` : "复制未成功，请长按或选中联系方式手动复制。" });
  }

  const contactAction = "inline-flex min-h-11 items-center justify-center rounded-[9px] border px-3 py-2 text-[13px] font-semibold motion-safe:transition-colors " + focus;
  const primary = " border-[#235de5] bg-[#235de5] !text-white hover:bg-[#174ec5]";
  const secondary = " border-[#c7d9f5] bg-white text-[#235de5] hover:bg-[#f0f6ff]";
  return (
    <>
      <div className="mt-[26px] flex flex-wrap items-center justify-between gap-2 border-t border-[#d0dff3] pt-[22px]">
        <h3 className="text-base font-semibold">联系方式</h3>
        <span className="text-[13px] text-[#485a73]">选择你方便的沟通方式</span>
      </div>
      <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {contactMethods.map(({ label, value, href, action, Icon }) => (
          <div key={label} className="min-w-0 rounded-xl border border-[#dce6f3] bg-white p-4 sm:last:col-span-2 lg:last:col-span-1">
            <dt className="flex items-center gap-2 text-[13px] font-semibold text-[#485a73]">
              <Icon size={17} strokeWidth={1.8} className="shrink-0 text-[#235de5]" aria-hidden="true" />
              {label}
            </dt>
            <dd className="mt-2.5">
              <span className="wrap-anywhere select-text text-[15px] font-semibold">{value}</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {href && <a href={href} className={contactAction + primary}>{action}</a>}
                <button type="button" aria-label={`复制${label}`} onClick={() => copy(label, value)} className={contactAction + " cursor-pointer" + (href ? secondary : primary)}>{href ? "复制" : "复制微信号"}</button>
              </div>
            </dd>
          </div>
        ))}
      </dl>
      <div role="status" aria-live="polite" className={feedback ? "pointer-events-none fixed bottom-6 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-xl bg-[#132645] px-[18px] py-3 text-[13px] text-white shadow-lg" : "sr-only"}>{feedback?.message ?? ""}</div>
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
          <div className={shell + " grid min-w-0 items-center gap-6 py-12 sm:gap-[30px] lg:grid-cols-[minmax(0,.83fr)_minmax(0,1fr)] lg:gap-7 lg:py-20"}>
            <div className="min-w-0">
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
            <aside className="min-w-0">
              <div className="grid items-center gap-x-3 min-[651px]:grid-cols-[1fr_auto]">
                <h2 className="text-xl font-semibold">深度学习 · 神经网络原理演示</h2>
                <a className={"order-3 inline-flex min-h-11 items-center text-sm font-semibold text-blue-700 hover:underline min-[651px]:order-none " + focus} href={basePath + "/about/ai-agent-design/"}>AI 产品设计与工程化方法论 ↗</a>
                <p className="col-span-full text-sm leading-7 text-slate-600">动态呈现神经网络从数据输入到参数更新的完整学习过程。</p>
              </div>
              <iframe title="XOR 神经网络交互训练" src={basePath + "/neural-training-v4.html"} className="block w-full border-0" style={{height: 550}} onLoad={event => {
                const frame = event.currentTarget;
                const body = frame.contentDocument?.body;
                if (!body) return;
                const resize = () => { frame.style.height = Math.ceil(body.getBoundingClientRect().height + 2) + "px"; };
                const observer = new ResizeObserver(resize);
                observer.observe(body);
                frame.contentWindow?.addEventListener("pagehide", () => observer.disconnect(), {once:true});
                resize();
              }} />
            </aside>
            <details className="col-span-full mx-auto w-full max-w-3xl text-sm leading-7 text-slate-600 [&_p]:my-3"><summary className="cursor-pointer py-3 text-center font-semibold text-blue-700">探索神经网络学习原理</summary><p>XOR 的规则很简单。两个输入不同，目标是 1，相同则是 0。试着观察 0 和 1 输入时，模型给出的概率如何逐渐靠近 1。</p><p>前向传播时，两个隐藏层逐层组合输入，输出层给出结果为 1 的概率。平均损失衡量四种输入的整体预测误差。反向传播计算各参数对损失的影响，更新阶段再据此调整权重和偏置。</p><p>蓝色连线表示正权重，紫色表示负权重，粗细表示绝对值。动画抽样展示训练，每轮演示完成后推进 20 次参数更新。点击阶段可暂停查看，横向拖动画面可调整视角。</p></details>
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
            <div className={panel + " !bg-[#eaf2ff] !p-4 sm:!p-6 lg:!p-[26px]"}>
              <p className="text-[11px] font-bold tracking-[0.12em] text-[#235de5]">CONTACT &amp; COLLABORATION</p>
              <h3 className="mt-2.5 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">一起探索更多可能。</h3>
              <p className="mt-2 mb-6 text-sm leading-relaxed text-[#485a73] sm:text-base">从业务问题出发，用产品设计与 AI 技术创造实际价值。</p>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
                {collaborationDirections.map(({ title, description, Icon }) => (
                  <article key={title} className="min-w-0 rounded-[14px] border border-[#dce6f3] bg-white p-3 sm:p-[18px] motion-safe:transition-[transform,box-shadow] motion-safe:hover:-translate-y-[3px] hover:shadow-[0_8px_18px_rgba(33,75,135,0.08)]">
                    <span className="grid size-10 place-items-center rounded-xl bg-[#eaf2ff] text-[#235de5]">
                      <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h4 className="mt-3.5 mb-1.5 text-base font-semibold sm:text-[17px]">{title}</h4>
                    <p className="text-[13px] leading-relaxed text-[#485a73] sm:text-sm">{description}</p>
                  </article>
                ))}
              </div>
              <ContactMethods />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
