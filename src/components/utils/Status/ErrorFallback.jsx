import React from "react";

// Friendly error block with an optional retry button.
export default function ErrorFallback({
  title = "Something went wrong",
  message = "We couldn't load this section. Please try again.",
  onRetry,
  retrying = false,
  tone = "dark",
  className = "py-16",
}) {
  const light = tone === "light";
  return (
    <div
      role="alert"
      className={`flex flex-col items-center justify-center gap-3 px-4 text-center ${className}`}
    >
      <span
        className={`flex size-12 items-center justify-center rounded-full text-2xl font-bold ${
          light ? "bg-white/15 text-white" : "bg-red-50 text-red-500"
        }`}
      >
        !
      </span>
      <h3 className={`text-lg font-semibold ${light ? "text-white" : "text-gray-800"}`}>{title}</h3>
      <p className={`max-w-md text-sm ${light ? "text-white/80" : "text-gray-500"}`}>{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          disabled={retrying}
          className="btn CTA rounded-lg text-sm disabled:opacity-60"
        >
          {retrying ? "Retrying..." : "Try again"}
        </button>
      )}
    </div>
  );
}
