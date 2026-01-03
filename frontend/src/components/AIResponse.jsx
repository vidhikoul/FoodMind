import React from "react";

export default function AIResponse({ data }) {
  if (!data) return null;

  const { intent, reasoning } = data;

  return (
    <div className="mt-8 bg-[#111] border border-gray-800 rounded-2xl p-6 max-w-2xl">
      {/* AI Understanding */}
      <h2 className="text-xl font-semibold text-white mb-3">
        🧠 AI Understanding
      </h2>

      <p className="text-gray-400 mb-4">
        Detected intent:{" "}
        <span className="text-white font-medium">{intent}</span>
      </p>

      {/* Summary */}
      <p className="text-gray-200 mb-4 leading-relaxed">
        {reasoning.summary}
      </p>

      {/* Key Insights */}
      {reasoning.keyInsights?.length > 0 && (
        <>
          <h3 className="text-lg font-medium text-white mb-2">
            What matters here
          </h3>
          <ul className="list-disc list-inside text-gray-300 space-y-1">
            {reasoning.keyInsights.map((insight, index) => (
              <li key={index}>{insight}</li>
            ))}
          </ul>
        </>
      )}

      {/* Recommendation */}
      <div className="mt-5 p-4 bg-green-900/20 border border-green-700 rounded-xl">
        <p className="text-green-400 font-medium">
          Recommendation
        </p>
        <p className="text-green-200 mt-1">
          {reasoning.recommendation}
        </p>
      </div>

      {/* Confidence */}
      <p className="mt-4 text-sm text-yellow-400">
        Confidence level: {reasoning.confidence}
      </p>
    </div>
  );
}
