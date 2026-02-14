"use client";

import { motion } from "framer-motion";

type AccentColor = "salmon" | "periwinkle" | "yellow" | "mint";

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: AccentColor;
  href?: string;
  delay?: number;
}

const shadowColors: Record<AccentColor, string> = {
  salmon: "#FF6B9D",
  periwinkle: "#A8B5FF",
  yellow: "#FFE66D",
  mint: "#7DFFB3",
};

export function BentoCard({
  children,
  className = "",
  accentColor = "salmon",
  href,
  delay = 0,
}: BentoCardProps) {
  const Wrapper = href ? "a" : "div";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <Wrapper
        {...(href ? { href } : {})}
        className={`block bg-card border-[3px] border-card-border rounded-2xl p-5 transition-all duration-200 hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] ${className}`}
        style={{
          boxShadow: `8px 8px 0px 0px ${shadowColors[accentColor]}`,
        }}
      >
        {children}
      </Wrapper>
    </motion.div>
  );
}
