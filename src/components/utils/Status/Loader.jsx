import React from "react";

// Spinner + label. tone="dark" for light backgrounds, "light" for purple sections.
export default function Loader({ label = "Loading...", tone = "dark", className = "py-16" }) {
  const color = tone === "light" ? "text-white" : "text-[#571078]";
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
    >
      <span
        className={`size-10 animate-spin rounded-full border-4 border-current border-t-transparent ${color}`}
      />
      <span className={`animate-pulse text-sm ${tone === "light" ? "text-white/80" : "text-gray-500"}`}>
        {label}
      </span>
    </div>
  );
}
