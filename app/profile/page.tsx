"use client";

import { motion } from "framer-motion";
import { ArrowLeft, User, Bell, Shield, Palette, Smartphone, Heart, LogOut, ChevronRight, Moon } from "lucide-react";
import Link from "next/link";
import { BentoCard } from "@/components/layout/BentoCard";

const settingsGroups = [
  {
    title: "Preferences",
    items: [
      { icon: Bell, label: "Notifications", value: "On", color: "text-salmon" },
      { icon: Palette, label: "Accent Color", value: "Salmon", color: "text-salmon" },
      { icon: Moon, label: "Dark Mode", value: "Always", color: "text-periwinkle" },
      { icon: Smartphone, label: "Haptic Feedback", value: "On", color: "text-periwinkle" },
    ],
  },
  {
    title: "Health",
    items: [
      { icon: Heart, label: "Health Goals", value: "Configured", color: "text-salmon" },
      { icon: Shield, label: "Data Privacy", value: "Protected", color: "text-mint" },
    ],
  },
];

export default function ProfilePage() {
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
          <h1 className="text-xl font-heading font-black text-text-primary">Profile</h1>
          <p className="text-xs text-text-secondary">Settings &amp; preferences</p>
        </div>
      </motion.header>

      <BentoCard className="mb-4" accentColor="salmon" delay={0.05}>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-salmon/20 border-[2px] border-salmon/30 flex items-center justify-center flex-shrink-0">
            <User size={28} className="text-salmon" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-heading font-black text-text-primary">Alex Rivera</h2>
            <p className="text-xs text-text-secondary">Member since Jan 2024</p>
            <div className="flex items-center gap-3 mt-1.5">
              <span className="text-[10px] px-2 py-0.5 bg-salmon/20 text-salmon rounded-full font-medium">
                PRO
              </span>
              <span className="text-[10px] text-text-muted">28 day streak</span>
            </div>
          </div>
        </div>
      </BentoCard>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { label: "Workouts", value: "143", color: "salmon" as const },
          { label: "Avg Score", value: "82", color: "periwinkle" as const },
          { label: "Best Streak", value: "45d", color: "yellow" as const },
        ].map((stat, i) => (
          <BentoCard key={stat.label} accentColor={stat.color} delay={0.1 + i * 0.05}>
            <div className="text-center">
              <motion.p
                className="text-2xl font-heading font-black text-text-primary"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                {stat.value}
              </motion.p>
              <span className="text-[10px] text-text-muted">{stat.label}</span>
            </div>
          </BentoCard>
        ))}
      </div>

      {settingsGroups.map((group, gi) => (
        <BentoCard
          key={group.title}
          className="mb-4"
          accentColor={gi === 0 ? "periwinkle" : "yellow"}
          delay={0.25 + gi * 0.1}
        >
          <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
            {group.title}
          </h3>
          <div className="space-y-1">
            {group.items.map((item) => (
              <button
                key={item.label}
                className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-charcoal transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-card-border/50 flex items-center justify-center">
                  <item.icon size={16} className={item.color} />
                </div>
                <span className="flex-1 text-sm text-text-primary text-left">{item.label}</span>
                <span className="text-xs text-text-muted">{item.value}</span>
                <ChevronRight size={14} className="text-text-muted" />
              </button>
            ))}
          </div>
        </BentoCard>
      ))}

      <BentoCard accentColor="salmon" delay={0.5}>
        <button className="w-full flex items-center justify-center gap-2 py-1 text-salmon font-heading font-bold text-sm">
          <LogOut size={16} />
          Sign Out
        </button>
      </BentoCard>

      <p className="text-center text-[10px] text-text-muted mt-4">
        VitalPulse v1.0.0 &bull; Made with care
      </p>
    </div>
  );
}
