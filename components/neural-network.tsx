"use client";

import { useEffect, useRef } from "react";
import { mountNeuralNetwork } from "@/lib/neural-engine";
import "./neural-network.css";

const phases = ["01 输入", "02 前向传播", "03 损失", "04 反向传播", "05 更新"];
const metrics = [["输入 / 目标", "sample", "—"], ["预测概率", "pred", "—"], ["平均损失", "loss", "—"], ["训练轮次", "epoch", "0"]];

export default function NeuralNetwork() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!root.current) return;
    return mountNeuralNetwork(root.current);
  }, []);
  return (
    <section className="nn-v3" ref={root} aria-label="神经网络交互演示">
      <div className="nn-head"><b>NEURAL NETWORK</b><span className="nn-live"><i aria-hidden="true" /><span data-nn="status">实时训练 · XOR</span></span></div>
      <canvas className="nn-scene" data-nn="scene" aria-label="四层神经网络：两个输入、五个隐藏节点、四个隐藏节点、一个输出；拖动或使用左右方向键改变观察角度" tabIndex={0}>四层全连接神经网络训练演示。</canvas>
      <div className="nn-phases" role="group" aria-label="学习阶段">
        {phases.map((label, i) => <button key={label} type="button" data-phase={i} className={i === 0 ? "current" : ""} aria-current={i === 0 ? "step" : undefined}>{label}</button>)}
      </div>
      <div className="nn-readouts">
        {metrics.map(([label, name, initial]) => <div key={name}><small>{label}</small><strong data-nn={name}>{initial}</strong></div>)}
      </div>
      <div className="nn-bottom"><span className="nn-desc" data-nn="desc">输入：将两个二进制特征送入网络。</span><div className="nn-tools"><button type="button" data-nn="play" aria-pressed="false">暂停</button></div></div>
      <details className="nn-detail">
        <summary>探索神经网络学习原理</summary>
        <div className="nn-tools nn-advanced"><button type="button" data-nn="step">下一步</button><button type="button" data-nn="reset">重新训练</button></div>
        <p>这是在浏览器中实际训练的 2–5–4–1 全连接神经网络。输入为 XOR 的两个二进制特征；隐藏层使用 tanh，输出使用 sigmoid，损失使用二元交叉熵。每次更新阶段执行 40 轮全批量梯度下降；达到 1200 轮后重新初始化模型并循环演示。动画展示当前代表性样本。曲线和读数来自模型计算，背景粒子及空间层为视觉表达，不代表物理结构。</p>
        <div className="nn-chart"><small>实际平均损失变化 · BCE</small><svg viewBox="0 0 300 66" preserveAspectRatio="none" role="img" aria-label="真实训练损失折线图"><path d="M0 64H300 M0 32H300 M0 1H300" fill="none" stroke="#dce6f3" /><path data-nn="lossline" fill="none" stroke="#235de5" strokeWidth="1.8" vectorEffect="non-scaling-stroke" /><circle data-nn="lossdot" r="2.5" fill="#235de5" /></svg><small data-nn="chart-caption" /></div>
        <p>蓝色连接为非负权重，紫色连接为负权重；前向信号向右，反向梯度向左。当前预测是输入样本输出，平均损失来自四个样本。拖动图形可调整观察视角。</p>
      </details>
    </section>
  );
}
