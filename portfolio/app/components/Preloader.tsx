"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRELOADER_DURATION_MS, shouldShowPreloader } from "../lib/preloader";

export default function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let storage: Storage | null = null;
    try {
      storage = window.sessionStorage;
    } catch {
      storage = null;
    }

    if (!shouldShowPreloader({ prefersReducedMotion, storage })) {
      return;
    }

    const showFrame = requestAnimationFrame(() => setVisible(true));
    const hideTimer = setTimeout(() => setVisible(false), PRELOADER_DURATION_MS);

    return () => {
      cancelAnimationFrame(showFrame);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100000,
            pointerEvents: "none",
          }}
        >
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: PRELOADER_DURATION_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: 3,
              transformOrigin: "left",
              background: "linear-gradient(90deg, var(--accent-green), var(--accent-blue))",
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
