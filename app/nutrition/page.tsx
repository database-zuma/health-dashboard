"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Flame, UtensilsCrossed, Apple } from "lucide-react";
import Link from "next/link";
import { BentoCard } from "@/components/layout/BentoCard";
import { getNutrients, getMealLog, getTodayMetrics } from "@/lib/mock-data";

export default function NutritionPage() {
  const nutrients = useMemo(() => getNutrients(), []);
  const meals = useMemo(() => getMealLog(), []);
  const metrics = getTodayMetrics().nutrition;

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
          <h1 className="text-xl font-heading font-black text-text-primary">Nutrition</h1>
          <p className="text-xs text-text-secondary">Today&apos;s intake</p>
        </div>
      </motion.header>

      <BentoCard className="mb-4" accentColor="yellow" delay={0.05}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-yellow/20 flex items-center justify-center">
              <Flame size={16} className="text-yellow" />
            </div>
            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
              Calorie Balance
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <motion.p
              className="text-2xl font-heading font-black text-yellow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {metrics.intake}
            </motion.p>
            <span className="text-[10px] text-text-muted">Intake</span>
          </div>
          <div>
            <motion.p
              className="text-2xl font-heading font-black text-salmon"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {metrics.burn}
            </motion.p>
            <span className="text-[10px] text-text-muted">Burned</span>
          </div>
          <div>
            <motion.p
              className="text-2xl font-heading font-black text-mint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {metrics.burn - metrics.intake}
            </motion.p>
            <span className="text-[10px] text-text-muted">Deficit</span>
          </div>
        </div>
      </BentoCard>

      <BentoCard className="mb-4" accentColor="salmon" delay={0.15}>
        <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-4">
          Macronutrients
        </h3>
        <div className="space-y-3">
          {nutrients.map((nutrient, i) => (
            <div key={nutrient.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-text-secondary font-medium">{nutrient.name}</span>
                <span className="text-text-muted">
                  {nutrient.current}g / {nutrient.goal}g
                </span>
              </div>
              <div className="h-3 bg-card-border rounded-full overflow-hidden border border-card-border">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: nutrient.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min((nutrient.current / nutrient.goal) * 100, 100)}%` }}
                  transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                />
              </div>
            </div>
          ))}
        </div>
      </BentoCard>

      <BentoCard accentColor="periwinkle" delay={0.25}>
        <div className="flex items-center gap-2 mb-4">
          <UtensilsCrossed size={14} className="text-periwinkle" />
          <h3 className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Meal Log
          </h3>
        </div>
        <div className="space-y-3">
          {meals.map((meal, i) => (
            <motion.div
              key={meal.meal}
              className="flex items-center gap-3 p-3 bg-charcoal rounded-xl border border-card-border"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + i * 0.08 }}
            >
              <div className="w-9 h-9 rounded-lg bg-periwinkle/15 flex items-center justify-center flex-shrink-0">
                <Apple size={16} className="text-periwinkle" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-text-primary">{meal.meal}</span>
                  <span className="text-xs font-heading font-bold text-yellow">{meal.calories} kcal</span>
                </div>
                <p className="text-[10px] text-text-muted truncate">{meal.items}</p>
              </div>
              <span className="text-[10px] text-text-muted flex-shrink-0">{meal.time}</span>
            </motion.div>
          ))}
        </div>
      </BentoCard>
    </div>
  );
}
