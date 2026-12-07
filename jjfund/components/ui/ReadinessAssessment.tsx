"use client";

import { useState } from "react";
import Link from "next/link";
import { readiness } from "@/lib/content";

export default function ReadinessAssessment() {
  const allQuestions = readiness.dimensions.flatMap((d) =>
    d.questions.map((q) => ({ dim: d.label, q }))
  );
  const [answers, setAnswers] = useState<(number | null)[]>(allQuestions.map(() => null));

  const answered = answers.filter((a) => a !== null).length;
  const complete = answered === allQuestions.length;
  const score = complete
    ? Math.round((answers.reduce<number>((sum, a) => sum + (a ?? 0), 0) / (allQuestions.length * 5)) * 100)
    : null;

  let reading = "";
  if (score !== null) {
    if (score >= 80) reading = "Strongly positioned — a conversation about capital and corridor entry makes sense now.";
    else if (score >= 60) reading = "Promising — a few foundations to firm up before a corridor move.";
    else if (score >= 40) reading = "Early — worth validating the model before expanding across borders.";
    else reading = "Very early — build the core first; the corridor can wait.";
  }

  return (
    <div>
      {readiness.dimensions.map((dim) => (
        <div key={dim.key} className="mt-10">
          <h3 className="font-display text-xl text-paper">{dim.label}</h3>
          {dim.questions.map((q) => {
            const idx = allQuestions.findIndex((x) => x.q === q);
            return (
              <div key={q} className="mt-5 border-t border-line/70 pt-5">
                <p className="max-w-[65ch] text-[15px] text-paper">{q}</p>
                <div className="mt-3 flex flex-wrap gap-2" role="radiogroup">
                  {[1, 2, 3, 4, 5].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setAnswers((prev) => prev.map((a, i) => (i === idx ? v : a)))}
                      aria-pressed={answers[idx] === v}
                      className={`h-10 w-10 rounded-full border text-sm font-medium transition-colors ${
                        answers[idx] === v
                          ? "border-accent bg-accent text-white"
                          : "border-line text-paper-dim hover:border-accent hover:text-accent"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                  <span className="ml-2 self-center text-xs text-paper-dim">1 = not yet · 5 = fully true</span>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div className="mt-12 border-t border-line pt-8">
        {score === null ? (
          <p className="text-sm text-paper-dim">
            Answer all {allQuestions.length} questions to see your score ({answered} answered).
          </p>
        ) : (
          <div>
            <p className="eyebrow">Your readiness score</p>
            <p className="mt-3 font-display text-6xl text-accent">{score}<span className="text-2xl text-paper-dim">/100</span></p>
            <p className="mt-3 max-w-[65ch] text-[17px] text-paper">{reading}</p>
            <Link
              href={readiness.cta.href}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-bright"
            >
              {readiness.cta.label}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
