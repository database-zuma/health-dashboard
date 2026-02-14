"use client";

import { motion } from "framer-motion";
import { Droplets } from "lucide-react";

export function HydrationWidget() {
  const current = 1600;
  const goal = 2500;
  const percent = Math.min((current / goal) * 100, 100);

  return (
    <div className="h-full flex flex-col items-center justify-center text-center">
      <div className="flex items-center gap-2 mb-3">
        <Droplets size={16} className="text-periwinkle" />
        <span className="text-[10px] font-medium text-text-secondary uppercase tracking-wider">
          Hydration
        </span>
      </div>

      <div className="relative w-16 h-20 mb-3">
        <svg viewBox="0 0 64 80" className="w-full h-full">
          <defs>
            <clipPath id="drop-clip">
              <path d="M32 4 C32 4, 8 36, 8 52 C8 66, 18 76, 32 76 C46 76, 56 66, 56 52 C56 36, 32 4, 32 4Z" />
            </clipPath>
          </defs>
          <path
            d="M32 4 C32 4, 8 36, 8 52 C8 66, 18 76, 32 76 C46 76, 56 66, 56 52 C56 36, 32 4, 32 4Z"
            fill="none"
            stroke="#333333"
            strokeWidth="2.5"
          />
          <g clipPath="url(#drop-clip)">
            <motion.rect
              x="0"
              width="64"
              height="80"
              fill="#A8B5FF"
              initial={{ y: 80 }}
              animate={{ y: 80 - (percent / 100) * 80 }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
              opacity={0.8}
            />
            <motion.rect
              x="-64"
              width="192"
              height="8"
              fill="#C0C9FF"
              opacity={0.4}
              initial={{ y: 80 }}
              animate={{ y: 80 - (percent / 100) * 80 - 2 }}
              transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
              style={{ animation: "wave 3s ease-in-out infinite" }}
              rx="4"
            />
          </g>
        </svg>
      </div>

      <motion.span
        className="text-lg font-heading font-black text-periwinkle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {(current / 1000).toFixed(1)}L
      </motion.span>
      <span className="text-[10px] text-text-muted">
        of {(goal / 1000).toFixed(1)}L goal
      </span>
    </div>
  );
}
