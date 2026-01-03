import React from "react";

export default function ThinkingState() {
  return (
    <div className="mt-8 max-w-2xl bg-[#0f0f0f] border border-gray-800 rounded-2xl p-6 animate-pulse">
      {/* Header */}
      <h2 className="text-lg font-semibold text-white mb-4">
        🧠 FOODMIND is thinking
      </h2>

      {/* Reasoning steps */}
      <div className="space-y-3 text-gray-400 text-sm">
        <p>• Interpreting ingredient context…</p>
        <p>• Inferring what matters to you…</p>
        <p>• Weighing health tradeoffs…</p>
        <p>• Checking scientific uncertainty…</p>
        <p>• Preparing a clear recommendation…</p>
      </div>

      {/* Footer hint */}
      <p className="mt-4 text-xs text-gray-500 italic">
        Reducing complexity so you don’t have to.
      </p>
    </div>
  );
}
