"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Flame, Timer, ArrowUpFromLine, Footprints } from "lucide-react";
import Link from "next/link";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import { BentoCard } from "@/components/layout/BentoCard";
import { getWeeklyActivity, getWeeklySteps, getTodayMetrics } from "@/lib/mock-data";

interface RingProps {
  progress: number;
  color: string;
  radius: number;
  strokeWidth: number;
}

function ActivityRing({ progress, color, radius, strokeWidth }: RingProps) {
  const circumference = 2 * Math.PI * radius;
  return (
    <g>
      <circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke="#333333"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <motion.circle
        cx="60"
        cy="60"
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: circumference * (1 - Math.min(progress, 1)) }}
        transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
      />
    </g>
  );
}

export default function ActivityPage() {
  const weeklyActivity = useMemo(() => getWeeklyActivity(), []);
  const weeklySteps = useMemo(() => getWeeklySteps(), []);
  const metrics = getTodayMetrics().activity;

  const ringData = [
    { label: "Move", progress: metrics.move, color: "#FF6B9D", value: `${metrics.moveCalories}`, unit: `/ ${metrics.moveGoal} cal`, icon: Flame },
    { label: "Exercise", progress: metrics.exercise, color: "#A8B5FF", value: `${metrics.exerciseMinutes}`, unit: `/ ${metrics.exerciseGoal} min`, icon: Timer },
    { label: "Stand", progress: metrics.stand, color: "#FFE66D", value: `${metrics.standHours}`, unit: `/ ${metrics.standGoal} hr`, icon: ArrowUpFromLine },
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
          <h1 className="text-xl font-heading font-black text-text-primary">Activity</h1>
          <p className="text-xs text-text-secondary">Today&apos;s progress</p>
        </div>
      </motion.header>

      <BentoCard className="mb-4" accentColor="salmon" delay={0.05}>
        <div className="flex items-center gap-6">
          <div className="relative w-[120px] h-[120px] flex-shrink-0">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <ActivityRing progress={metrics.move} color="#FF6B9D" radius={50} strokeWidth={8} />
              <ActivityRing progress={metrics.exercise} color="#A8B5FF" radius={40} strokeWidth={8} />
              <ActivityRing progress={metrics.stand} color="#FFE66D" radius={30} strokeWidth={8} />
            </svg>
          </div>

          <div className="flex-1 space-y-3">
            {ringData.map((ring) => (
              <div key={ring.label} className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: ring.color }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-heading font-bold" style={{ color: ring.color }}>
                      {ring.value}
                    </span>
                    <span className="text-[10px] text-text-muted">{ring.unit}</span>
                  </div>
                  <span className="text-[10px] text-text-muted">{ring.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </BentoCard>

      <BentoCard className="mb-4 min-h-[220px]" accentColor="periwinkle" delay={0.15}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Weekly Activity
          </span>
        </div>
        <div className="h-[160px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyActivity}>
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10, fill: "#666" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis hide domain={[0, 1.2]} />
              <Tooltip
                contentStyle={{
                  background: "#252525",
                  border: "2px solid #333333",
                  borderRadius: "12px",
                  fontSize: "11px",
                  color: "#fff",
                }}
                formatter={(value) => [`${Math.round(Number(value) * 100)}%`]}
              />
              <Legend
                iconSize={8}
                wrapperStyle={{ fontSize: "10px", color: "#999" }}
              />
              <Bar dataKey="move" fill="#FF6B9D" radius={[4, 4, 0, 0]} />
              <Bar dataKey="exercise" fill="#A8B5FF" radius={[4, 4, 0, 0]} />
              <Bar dataKey="stand" fill="#FFE66D" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>

      <BentoCard className="min-h-[200px]" accentColor="salmon" delay={0.25}>
        <div className="flex items-center gap-2 mb-4">
          <Footprints size={14} className="text-salmon" />
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Weekly Steps
          </span>
        </div>
        <div className="h-[140px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklySteps}>
              <XAxis
                dataKey="day"
                tick={{ fontSize: 10, fill: "#666" }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis hide domain={[0, 15000]} />
              <Tooltip
                contentStyle={{
                  background: "#252525",
                  border: "2px solid #333333",
                  borderRadius: "12px",
                  fontSize: "12px",
                  color: "#fff",
                }}
                formatter={(value) => [Number(value).toLocaleString(), "Steps"]}
              />
              <Bar dataKey="value" fill="#FF6B9D" radius={[6, 6, 0, 0]} animationDuration={1500} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </BentoCard>
    </div>
  );
}
