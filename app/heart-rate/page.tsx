"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, TrendingDown, TrendingUp, Minus } from "lucide-react";
import Link from "next/link";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
  Tooltip,
} from "recharts";
import { BentoCard } from "@/components/layout/BentoCard";
import { generateHeartRateData, generateWeeklyHeartRate, getTodayMetrics } from "@/lib/mock-data";

export default function HeartRatePage() {
  const hourlyData = useMemo(() => generateHeartRateData(), []);
  const weeklyData = useMemo(() => generateWeeklyHeartRate(), []);
  const metrics = getTodayMetrics().heartRate;

  const stats = [
    { label: "Current", value: `${metrics.current}`, unit: "bpm", icon: Heart, color: "text-salmon" },
    { label: "Resting", value: `${metrics.resting}`, unit: "bpm", icon: Minus, color: "text-periwinkle" },
    { label: "Min", value: `${metrics.min}`, unit: "bpm", icon: TrendingDown, color: "text-mint" },
    { label: "Max", value: `${metrics.max}`, unit: "bpm", icon: TrendingUp, color: "text-yellow" },
  ];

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
          <h1 className="text-xl font-heading font-black text-text-primary">Heart Rate</h1>
          <p className="text-xs text-text-secondary">Today&apos;s monitoring</p>
        </div>
      </motion.header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 mb-4">
        {stats.map((stat, i) => (
          <BentoCard key={stat.label} accentColor="salmon" delay={0.05 * i}>
            <div className="flex items-center gap-2 mb-2">
              <stat.icon size={14} className={stat.color} />
              <span className="text-[10px] text-text-muted uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-heading font-black ${stat.color}`}>{stat.value}</span>
              <span className="text-[10px] text-text-muted">{stat.unit}</span>
            </div>
          </BentoCard>
        ))}
      </div>

      <BentoCard className="mb-4 min-h-[240px]" accentColor="salmon" delay={0.25}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            24-Hour Trend
          </span>
          <span className="text-[10px] text-text-muted">BPM</span>
        </div>
        <div className="h-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" vertical={false} />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 10, fill: "#666" }}
                tickLine={false}
                axisLine={false}
                interval={5}
              />
              <YAxis
                domain={[45, 100]}
                tick={{ fontSize: 10, fill: "#666" }}
                tickLine={false}
                axisLine={false}
                width={30}
              />
              <Tooltip
                contentStyle={{
                  background: "#252525",
                  border: "2px solid #333333",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff",
                }}
              />
              <Line
                type="monotone"
                dataKey="bpm"
                stroke="#FF6B9D"
                strokeWidth={2.5}
                dot={false}
                animationDuration={2000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      <BentoCard className="min-h-[200px]" accentColor="periwinkle" delay={0.35}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Weekly Average
          </span>
          <span className="text-[10px] text-text-muted">Avg BPM per day</span>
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
              <YAxis hide domain={[50, 85]} />
              <Bar
                dataKey="value"
                fill="#A8B5FF"
                radius={[6, 6, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      <BentoCard className="mt-4" accentColor="yellow" delay={0.45}>
        <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
          Zones Today
        </h3>
        <div className="space-y-2">
          {[
            { zone: "Resting", range: "50–60", time: "6h 30m", pct: 65, color: "#A8B5FF" },
            { zone: "Fat Burn", range: "60–70", time: "2h 15m", pct: 22, color: "#FFE66D" },
            { zone: "Cardio", range: "70–85", time: "45m", pct: 9, color: "#FF6B9D" },
            { zone: "Peak", range: "85+", time: "15m", pct: 4, color: "#FF6B9D" },
          ].map((z) => (
            <div key={z.zone}>
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-text-secondary">{z.zone} ({z.range} bpm)</span>
                <span className="text-text-muted">{z.time}</span>
              </div>
              <div className="h-2 bg-card-border rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: z.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${z.pct}%` }}
                  transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
