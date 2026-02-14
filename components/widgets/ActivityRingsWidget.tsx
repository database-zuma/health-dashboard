"use client";

import { motion } from "framer-motion";

interface RingData {
  label: string;
  progress: number;
  color: string;
  radius: number;
}

export function ActivityRingsWidget() {
  const rings: RingData[] = [
    { label: "Move", progress: 0.75, color: "#FF6B9D", radius: 34 },
    { label: "Exercise", progress: 0.50, color: "#A8B5FF", radius: 26 },
    { label: "Stand", progress: 0.90, color: "#FFE66D", radius: 18 },
  ];

  return (
    <div className="h-full flex flex-col">
      <span className="text-xs font-medium text-text-secondary uppercase tracking-wider mb-3">
        Activity
      </span>

      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-24 h-24">
          <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
            {rings.map((ring) => {
              const circumference = 2 * Math.PI * ring.radius;
              return (
                <g key={ring.label}>
                  <circle
                    cx="40"
                    cy="40"
                    r={ring.radius}
                    fill="none"
                    stroke="#333333"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r={ring.radius}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{
                      strokeDashoffset:
                        circumference * (1 - ring.progress),
                    }}
                    transition={{
                      duration: 1.5,
                      delay: 0.3,
                      ease: "easeOut",
                    }}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="flex justify-between mt-2">
        {rings.map((ring) => (
          <div key={ring.label} className="flex items-center gap-1">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: ring.color }}
            />
            <span className="text-[10px] text-text-muted">
              {Math.round(ring.progress * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
