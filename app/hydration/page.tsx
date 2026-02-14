"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Droplets, Plus, GlassWater, Coffee, Leaf } from "lucide-react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  ReferenceLine,
} from "recharts";
import { BentoCard } from "@/components/layout/BentoCard";
import { getHydrationLog, getWeeklyHydration, getTodayMetrics } from "@/lib/mock-data";

const typeIcons: Record<string, typeof GlassWater> = {
  Water: GlassWater,
  Coffee: Coffee,
  Tea: Leaf,
};

export default function HydrationPage() {
  const log = useMemo(() => getHydrationLog(), []);
  const weeklyData = useMemo(() => getWeeklyHydration(), []);
  const metrics = getTodayMetrics().hydration;
  const percent = Math.min((metrics.current / metrics.goal) * 100, 100);

  return (
    <div className="px-4 pt-6 pb-4 max-w-2xl mx-auto">
      <motion.header
        className="flex items-center gap-3 mb-6"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Link
          href="/"
          className="w-10 h-10 rounded-xl bg-card border-[2px] border-card-border flex items-center justify-center hover:bg-card-hover transition-colors"
        >
          <ArrowLeft size={18} className="text-text-secondary" />
        </Link>
        <div>
          <h1 className="text-xl font-heading font-black text-text-primary">Hydration</h1>
          <p className="text-xs text-text-secondary">Stay hydrated today</p>
        </div>
      </motion.header>

      <BentoCard className="mb-4" accentColor="periwinkle" delay={0.05}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Droplets size={16} className="text-periwinkle" />
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              Today&apos;s Progress
            </span>
          </div>
          <span className="text-xs text-text-muted">{Math.round(percent)}%</span>
        </div>

        <div className="flex items-end gap-6">
          <div className="relative w-20 h-28 flex-shrink-0">
            <svg viewBox="0 0 64 90" className="w-full h-full">
              <defs>
                <clipPath id="drop-detail">
                  <path d="M32 4 C32 4, 6 40, 6 58 C6 74, 17 86, 32 86 C47 86, 58 74, 58 58 C58 40, 32 4, 32 4Z" />
                </clipPath>
              </defs>
              <path
                d="M32 4 C32 4, 6 40, 6 58 C6 74, 17 86, 32 86 C47 86, 58 74, 58 58 C58 40, 32 4, 32 4Z"
                fill="none"
                stroke="#333333"
                strokeWidth="2"
              />
              <g clipPath="url(#drop-detail)">
                <motion.rect
                  x="0"
                  width="64"
                  height="90"
                  fill="#A8B5FF"
                  opacity={0.7}
                  initial={{ y: 90 }}
                  animate={{ y: 90 - (percent / 100) * 90 }}
                  transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                />
                <motion.rect
                  x="-64"
                  width="192"
                  height="6"
                  fill="#C0C9FF"
                  opacity={0.5}
                  initial={{ y: 90 }}
                  animate={{ y: 90 - (percent / 100) * 90 - 2 }}
                  transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
                  style={{ animation: "wave 3s ease-in-out infinite" }}
                  rx="3"
                />
              </g>
            </svg>
          </div>

          <div className="flex-1">
            <motion.p
              className="text-4xl font-heading font-black text-periwinkle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {(metrics.current / 1000).toFixed(1)}L
            </motion.p>
            <p className="text-xs text-text-muted mb-4">
              of {(metrics.goal / 1000).toFixed(1)}L goal
            </p>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-periwinkle text-charcoal font-heading font-bold text-sm rounded-xl border-[2px] border-periwinkle-dark hover:bg-periwinkle-light transition-colors">
              <Plus size={16} />
              Add Water
            </button>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="mb-4" accentColor="periwinkle" delay={0.15}>
        <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
          Today&apos;s Log
        </h3>
        <div className="space-y-2">
          {log.map((entry, i) => {
            const Icon = typeIcons[entry.type] || GlassWater;
            return (
              <motion.div
                key={`${entry.time}-${entry.type}`}
                className="flex items-center gap-3 p-2.5 bg-charcoal rounded-xl border border-card-border"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.06 }}
              >
                <div className="w-8 h-8 rounded-lg bg-periwinkle/15 flex items-center justify-center">
                  <Icon size={14} className="text-periwinkle" />
                </div>
                <div className="flex-1">
                  <span className="text-sm font-medium text-text-primary">{entry.type}</span>
                </div>
                <span className="text-xs font-heading font-bold text-periwinkle">{entry.amount}ml</span>
                <span className="text-[10px] text-text-muted">{entry.time}</span>
              </motion.div>
            );
          })}
        </div>
      </BentoCard>

      <BentoCard className="min-h-[200px]" accentColor="yellow" delay={0.25}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Weekly Intake
          </span>
          <span className="text-[10px] text-text-muted">ml per day</span>
        </div>
        <div className="h-[140px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData}>
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10, fill: "#666" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis hide domain={[0, 3000]} />
              <Tooltip
                contentStyle={{
                  background: "#252525",
                  border: "2px solid #333333",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff",
                }}
                formatter={(value) => [`${value}ml`, "Water"]}
              />
              <ReferenceLine y={2500} stroke="#FFE66D" strokeDasharray="4 4" strokeWidth={1.5} />
              <Bar dataKey="value" fill="#A8B5FF" radius={[6, 6, 0, 0]} animationDuration={1500} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center gap-1.5 mt-2">
          <div className="w-4 h-0.5 bg-yellow rounded" />
          <span className="text-[10px] text-text-muted">Daily goal (2.5L)</span>
        </div>
      </BentoCard>
    </div>
  );
}
