"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { home } from "@/lib/content";

export default function JourneyMap() {
  const stages = home.journey.stages;
  const [active, setActive] = useState(0);
  const stage = stages[active];

  return (
    <div>
      <ol className="flex flex-col gap-0 md:flex-row md:items-stretch" aria-label="90-day journey stages">
        {stages.map((s, i) => {
          const selected = i === active;
          return (
            <li key={s.key} className="flex-1">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={selected}
                className={`group flex w-full items-center gap-3 border-t-2 px-1 py-4 text-left transition-colors md:flex-col md:items-start md:gap-2 ${
                  selected ? "border-accent" : "border-line hover:border-accent/50"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                    selected ? "bg-accent text-white" : "bg-ink-soft text-paper-dim group-hover:bg-accent/10 group-hover:text-accent"
                  }`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className={`block font-semibold ${selected ? "text-accent" : "text-paper"}`}>{s.label}</span>
                  <span className="block text-xs text-paper-dim">{s.weeks}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <AnimatePresence mode="wait">
        <motion.div
          key={stage.key}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="mt-8 max-w-[65ch]"
        >
          <p className="text-[17px] leading-relaxed text-paper">{stage.summary}</p>
          <p className="mt-4 text-sm text-paper-dim">
            Draws on: {stage.services.join(" · ")}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
