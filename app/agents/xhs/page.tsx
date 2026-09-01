import type { Metadata } from "next";
import XhsWorkflow from "../components/XhsWorkflow";

export const metadata: Metadata = {
  title: "小红书内容运营 Agent｜杨浩",
  description: "由 Brief、Planner、Writer、Visual、Publisher、Review 六个 Agent 完成需求解析、选题、笔记、视觉、发布与复盘。",
};

export default function XhsAgentPage() {
  return <XhsWorkflow />;
}
