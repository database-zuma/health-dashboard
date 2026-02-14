"use client";

import { motion } from "framer-motion";
import { Moon } from "lucide-react";

export function SleepWidget() {
  const score = 85;
  const hours = 7.5;

  return (
    <div className="h-full flex flex-col items-center justify-center text-center">
      <div className="w-10 h-10 rounded-xl bg-periwinkle/20 flex items-center justify-center mb-3">
        <Moon size={20} className="text-periwinkle" />
      </div>

      <span className="text-[10px] font-medium text-text-secondary uppercase tracking-wider mb-2">
        Sleep Score
      </span>

      <div className="relative w-20 h-20 mb-2">
        <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="#333333"
            strokeWidth="6"
          />
          <motion.circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="#A8B5FF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 34}
            initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
            animate={{
              strokeDashoffset: 2 * Math.PI * 34 * (1 - score / 100),
            }}
            transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-xl font-heading font-black text-periwinkle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {score}
          </motion.span>
        </div>
      </div>

      <p className="text-xs text-text-secondary">
        <span className="text-text-primary font-semibold">{hours}h</span> total
        sleep
      </p>
    </div>
  );
}
