"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  YAxis,
} from "recharts";
import { generateHeartRateData } from "@/lib/mock-data";

export function HeartRateWidget() {
  const data = useMemo(() => generateHeartRateData(), []);
  const currentBpm = 72;

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-salmon/20 flex items-center justify-center">
            <Heart size={16} className="text-salmon" fill="#FF6B9D" />
          </div>
          <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            Heart Rate
          </span>
        </div>
        <span className="text-[10px] text-text-muted">Live</span>
      </div>

      <div className="flex items-baseline gap-1 mb-3">
        <motion.span
          className="text-3xl font-heading font-black text-salmon"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ animation: "pulse-gentle 2s ease-in-out infinite" }}
        >
          {currentBpm}
        </motion.span>
        <span className="text-xs text-text-muted">bpm</span>
      </div>

      <div className="flex-1 min-h-0 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <YAxis domain={[45, 100]} hide />
            <Line
              type="monotone"
              dataKey="bpm"
              stroke="#FF6B9D"
              strokeWidth={2}
              dot={false}
              animationDuration={2000}
              animationEasing="ease-in-out"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between mt-2 text-[10px] text-text-muted">
        <span>Min 58</span>
        <span>Avg 68</span>
        <span>Max 95</span>
      </div>
    </div>
  );
}
