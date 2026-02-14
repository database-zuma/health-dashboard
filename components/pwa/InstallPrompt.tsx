"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Share } from "lucide-react";
import { usePwaInstall } from "@/hooks/use-pwa-install";

export function InstallPrompt() {
  const { canInstall, isInstalled, isIOS, install } = usePwaInstall();
  const [dismissed, setDismissed] = useState(false);

  if (isInstalled || dismissed) return null;
  if (!canInstall && !isIOS) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="fixed bottom-20 left-4 right-4 z-50 bg-card border-[3px] border-card-border rounded-2xl p-4"
        style={{ boxShadow: "8px 8px 0px 0px #FF6B9D" }}
      >
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-3 right-3 text-text-muted hover:text-text-primary transition-colors"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-salmon/20 flex items-center justify-center flex-shrink-0">
            {isIOS ? (
              <Share size={20} className="text-salmon" />
            ) : (
              <Download size={20} className="text-salmon" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-heading font-bold text-sm">Install VitalPulse</p>
            {isIOS ? (
              <p className="text-xs text-text-secondary mt-0.5">
                Tap <Share size={12} className="inline" /> then &quot;Add to Home Screen&quot;
              </p>
            ) : (
              <p className="text-xs text-text-secondary mt-0.5">
                Get the full app experience
              </p>
            )}
          </div>
          {!isIOS && (
            <button
              onClick={install}
              className="px-4 py-2 bg-salmon text-charcoal font-heading font-bold text-sm rounded-xl border-[2px] border-salmon-dark hover:bg-salmon-light transition-colors flex-shrink-0"
            >
              Install
            </button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
