"use client";

import { motion } from "framer-motion";
import { Bell, ChevronRight } from "lucide-react";
import { BentoCard } from "@/components/layout/BentoCard";
import { HeartRateWidget } from "@/components/widgets/HeartRateWidget";
import { SleepWidget } from "@/components/widgets/SleepWidget";
import { NutritionWidget } from "@/components/widgets/NutritionWidget";
import { HydrationWidget } from "@/components/widgets/HydrationWidget";
import { RecoveryWidget } from "@/components/widgets/RecoveryWidget";
import { ActivityRingsWidget } from "@/components/widgets/ActivityRingsWidget";
import { StepsWidget } from "@/components/widgets/StepsWidget";

export default function Dashboard() {
  const greeting = getGreeting();

  return (
    <div className="px-4 pt-6 pb-4 max-w-2xl mx-auto">
      <motion.header
        className="flex items-center justify-between mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div>
          <p className="text-xs text-text-secondary uppercase tracking-widest mb-0.5">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </p>
          <h1 className="text-2xl font-heading font-black text-text-primary">
            {greeting}
          </h1>
        </div>
        <button className="relative w-10 h-10 rounded-xl bg-card border-[2px] border-card-border flex items-center justify-center hover:bg-card-hover transition-colors">
          <Bell size={18} className="text-text-secondary" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-salmon rounded-full border-2 border-charcoal" />
        </button>
      </motion.header>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <BentoCard
          className="col-span-2 row-span-2 min-h-[220px]"
          accentColor="salmon"
          href="/heart-rate"
          delay={0.05}
        >
          <div className="h-full flex flex-col">
            <HeartRateWidget />
            <div className="flex items-center gap-1 mt-2 text-[10px] text-text-muted">
              <span>View details</span>
              <ChevronRight size={12} />
            </div>
          </div>
        </BentoCard>

        <BentoCard
          className="col-span-1 row-span-2 min-h-[220px]"
          accentColor="periwinkle"
          href="/sleep"
          delay={0.1}
        >
          <SleepWidget />
        </BentoCard>

        <BentoCard
          className="col-span-1 row-span-2 min-h-[220px]"
          accentColor="periwinkle"
          href="/hydration"
          delay={0.15}
        >
          <HydrationWidget />
        </BentoCard>

        <BentoCard
          className="col-span-2 min-h-[160px]"
          accentColor="yellow"
          href="/nutrition"
          delay={0.2}
        >
          <NutritionWidget />
        </BentoCard>

        <BentoCard
          className="col-span-1 min-h-[160px]"
          accentColor="mint"
          delay={0.25}
        >
          <RecoveryWidget />
        </BentoCard>

        <BentoCard
          className="col-span-1 min-h-[160px]"
          accentColor="salmon"
          href="/activity"
          delay={0.3}
        >
          <ActivityRingsWidget />
        </BentoCard>

        <BentoCard
          className="col-span-2 sm:col-span-4 min-h-[100px]"
          accentColor="salmon"
          delay={0.35}
        >
          <StepsWidget />
        </BentoCard>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}
