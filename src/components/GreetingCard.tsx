// Fixture: Consumer UI — React component displaying greeting data

import React from "react";

interface GreetingCardProps {
  id: string;
  message: string;
  locale: string;
  tone: "formal" | "casual" | "friendly";
  category: string;
  legacyCode: string;
}

export function GreetingCard({
  message,
  locale,
  tone,
  category,
  legacyCode,
}: GreetingCardProps) {
  // Conditional styling based on metadata.tone
  const toneStyles: Record<string, string> = {
    formal: "border-blue-500 bg-blue-50",
    casual: "border-green-500 bg-green-50",
    friendly: "border-yellow-500 bg-yellow-50",
  };

  const style = toneStyles[tone] ?? "border-gray-300";

  return (
    <div className={`rounded border-2 p-4 ${style}`}>
      <p className="text-lg font-bold">{message}</p>
      <p className="text-sm text-gray-500">
        Locale: {locale} | Category: {category}
      </p>
      {/* Display usage of legacyCode */}
      <p className="mt-2 text-xs text-gray-400">Code: {legacyCode}</p>
    </div>
  );
}
