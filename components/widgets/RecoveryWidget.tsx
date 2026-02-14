"use client";

import { motion } from "framer-motion";
import { BatteryCharging } from "lucide-react";

export function RecoveryWidget() {
  const percentage = 78;

  const getColor = (pct: number) => {
    if (pct >= 70) return { text: "text-mint", bg: "bg-mint/20", fill: "#7DFFB3" };
    if (pct >= 40) return { text: "text-yellow", bg: "bg-yellow/20", fill: "#FFE66D" };
    return { text: "text-salmon", bg: "bg-salmon/20", fill: "#FF6B9D" };
  };

  const colors = getColor(percentage);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center">
      <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center mb-3`}>
        <BatteryCharging size={20} className={colors.text} />
      </div>

      <span className="text-[10px] font-medium text-text-secondary uppercase tracking-wider mb-2">
        Recovery
      </span>

      <motion.span
        className={`text-3xl font-heading font-black ${colors.text}`}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        {percentage}%
      </motion.span>

      <div className="w-full mt-3 h-2 bg-card-border rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: colors.fill }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
        />
      </div>

      <p className="text-[10px] text-text-muted mt-2">Good recovery</p>
    </div>
  );
}
