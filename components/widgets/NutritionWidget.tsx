"use client";

import { motion } from "framer-motion";
import { Flame } from "lucide-react";

export function NutritionWidget() {
  const intake = 1850;
  const goal = 2000;
  const burned = 2200;

  const intakePercent = Math.min((intake / goal) * 100, 100);
  const burnPercent = Math.min((burned / goal) * 100, 100);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-yellow/20 flex items-center justify-center">
            <Flame size={16} className="text-yellow" />
          </div>
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Nutrition
          </span>
        </div>
      </div>

      <div className="flex items-baseline gap-1 mb-4">
        <motion.span
          className="text-2xl font-heading font-black text-yellow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {intake}
        </motion.span>
        <span className="text-xs text-text-muted">/ {goal} kcal</span>
      </div>

      <div className="space-y-3 flex-1">
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-text-secondary">Intake</span>
            <span className="text-yellow font-medium">{intake} kcal</span>
          </div>
          <div className="h-3 bg-card-border rounded-full overflow-hidden border border-card-border">
            <motion.div
              className="h-full rounded-full bg-yellow"
              initial={{ width: 0 }}
              animate={{ width: `${intakePercent}%` }}
              transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-text-secondary">Burned</span>
            <span className="text-salmon font-medium">{burned} kcal</span>
          </div>
          <div className="h-3 bg-card-border rounded-full overflow-hidden border border-card-border">
            <motion.div
              className="h-full rounded-full bg-salmon"
              initial={{ width: 0 }}
              animate={{ width: `${burnPercent}%` }}
              transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      <p className="text-[10px] text-text-muted mt-2">
        Net: <span className="text-mint font-medium">-350 kcal</span> deficit
      </p>
    </div>
  );
}
