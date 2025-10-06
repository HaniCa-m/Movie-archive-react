import { useState } from "react";

export default function FilterButtons() {
  const [isDubbed, setIsDubbed] = useState(false);
  const [isSubtitled, setIsSubtitled] = useState(false);

  return (
    <div className="flex gap-6 w-40">
      {/* Dubbed Switch */}
      <div className="flex items-center justify-between gap-2">
        <label className="text-md text-white">Language</label>
        <button
          onClick={() => setIsDubbed(!isDubbed)}
          className={`w-12 h-6 flex items-center rounded-full border-2 p-1 transition-all duration-300
            ${isDubbed ? "border-rose-600" : "border-neutral-400"}`}
          aria-pressed={isDubbed}
          aria-label="Toggle Dubbed"
        >
          <span
            className={`w-4 h-4 bg-rose-600 rounded-full shadow-md transform transition-transform duration-300
              ${isDubbed ? "translate-x-6 " : "translate-x-0"}`}
          ></span>
        </button>
      </div>

      {/* Subtitled Dot Toggle */}
      <div className="flex items-center gap-2 justify-between">
        <label className="text-md text-white">Subtitled</label>
        <button
          onClick={() => setIsSubtitled(!isSubtitled)}
          className="flex items-center"
          aria-pressed={isSubtitled}
          aria-label="Toggle Subtitled"
        >
          <span
            className={`w-5 h-5 rounded-full border-4 transition-colors duration-200
              ${isSubtitled ? "border-rose-600 bg-rose-600" : "border-rose-600 bg-transparent"}`}
          ></span>
        </button>
      </div>
    </div>
  );
}
