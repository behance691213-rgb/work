import type { Metadata } from "next";
import AdOpsConsole from "../components/AdOpsConsole";

export const metadata: Metadata = {
  title: "AdPilot 全球广告投放 Agent｜杨浩",
  description: "由Supervisor编排策略、受众、预算与效果分析，支持国内、海外和全球多市场广告决策。",
};

export default function AdPilotPage() {
  return <AdOpsConsole />;
}
