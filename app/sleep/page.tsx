"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Moon, Clock, Zap, BrainCircuit } from "lucide-react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { BentoCard } from "@/components/layout/BentoCard";
import { getSleepStages, getWeeklySleep, getTodayMetrics } from "@/lib/mock-data";

export default function SleepPage() {
  const stages = useMemo(() => getSleepStages(), []);
  const weeklyData = useMemo(() => getWeeklySleep(), []);
  const metrics = getTodayMetrics().sleep;
  const totalHours = stages.reduce((sum, s) => sum + s.hours, 0);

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
          <h1 className="text-xl font-heading font-black text-text-primary">Sleep Analysis</h1>
          <p className="text-xs text-text-secondary">Last night&apos;s report</p>
        </div>
      </motion.header>

      <BentoCard className="mb-4" accentColor="periwinkle" delay={0.05}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-periwinkle/20 flex items-center justify-center">
              <Moon size={16} className="text-periwinkle" />
            </div>
            <div>
              <span className="text-xs text-text-muted">Sleep Score</span>
              <div className="flex items-baseline gap-1">
                <motion.span
                  className="text-3xl font-heading font-black text-periwinkle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {metrics.score}
                </motion.span>
                <span className="text-xs text-text-muted">/100</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-text-muted">Total</span>
            <p className="text-lg font-heading font-bold text-text-primary">{metrics.hours}h</p>
          </div>
        </div>

        <div className="flex gap-1 h-8 rounded-lg overflow-hidden mb-3">
          {stages.map((stage, i) => (
            <motion.div
              key={stage.stage}
              className="h-full rounded-md"
              style={{ backgroundColor: stage.color, flex: stage.hours / totalHours }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
            />
          ))}
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {stages.map((stage) => (
            <div key={stage.stage} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: stage.color }} />
              <span className="text-[10px] text-text-muted">
                {stage.stage} {stage.hours}h
              </span>
            </div>
          ))}
        </div>
      </BentoCard>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Deep Sleep", value: `${metrics.deep}h`, icon: BrainCircuit, color: "periwinkle" as const },
          { label: "REM", value: `${metrics.rem}h`, icon: Zap, color: "salmon" as const },
          { label: "Bedtime", value: "11:15 PM", icon: Clock, color: "yellow" as const },
        ].map((item, i) => (
          <BentoCard key={item.label} accentColor={item.color} delay={0.15 + i * 0.05}>
            <div className="text-center">
              <item.icon size={18} className="mx-auto mb-2 text-text-secondary" />
              <p className="text-lg font-heading font-black text-text-primary">{item.value}</p>
              <span className="text-[10px] text-text-muted">{item.label}</span>
            </div>
          </BentoCard>
        ))}
      </div>

      <BentoCard className="min-h-[200px]" accentColor="periwinkle" delay={0.35}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Weekly Sleep
          </span>
          <span className="text-[10px] text-text-muted">Hours per night</span>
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
              <YAxis hide domain={[4, 10]} />
              <Tooltip
                contentStyle={{
                  background: "#252525",
                  border: "2px solid #333333",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff",
                }}
                formatter={(value) => [`${value}h`, "Sleep"]}
              />
              <Bar dataKey="value" fill="#A8B5FF" radius={[6, 6, 0, 0]} animationDuration={1500} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      <BentoCard className="mt-4" accentColor="yellow" delay={0.45}>
        <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
          Sleep Tips
        </h3>
        <div className="space-y-2">
          {[
            "Your deep sleep is above average — great recovery!",
            "Try maintaining a consistent bedtime around 11 PM.",
            "Screen time before bed may reduce REM quality.",
          ].map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-text-secondary">
              <span className="text-periwinkle mt-0.5">&#x2022;</span>
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
