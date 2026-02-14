"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Footprints } from "lucide-react";

export function StepsWidget() {
  const current = 8547;
  const goal = 10000;
  const percent = Math.min((current / goal) * 100, 100);
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.floor(v).toLocaleString());
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const controls = animate(count, current, {
      duration: 2,
      ease: "easeOut",
    });

    const unsubscribe = rounded.on("change", (v) => setDisplayValue(v));

    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [count, current, rounded]);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-8 h-8 rounded-lg bg-salmon/20 flex items-center justify-center">
          <Footprints size={16} className="text-salmon" />
        </div>
        <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
          Steps
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <motion.span
          className="text-3xl font-heading font-black text-text-primary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {displayValue}
        </motion.span>
        <span className="text-[10px] text-text-muted">
          of {goal.toLocaleString()} goal
        </span>
      </div>

      <div className="h-2 bg-card-border rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-salmon"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
