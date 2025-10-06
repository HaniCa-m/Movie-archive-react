import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

interface Props {
  fromYear: number | null;
  toYear: number | null;
  onChange: (year: number | null) => void;
}

const ReleaseYearFromDropdown = ({ fromYear, toYear, onChange }: Props) => {
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: currentYear - 1919 }, (_, i) => currentYear - i);

  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="flex items-center gap-4 w-full max-w-md">
      <label className="block text-md w-32 text-white">Year From</label>
      <div className="relative w-full">
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="bg-neutral-700 text-rose-600 px-4 py-2 w-full flex justify-between items-center rounded-lg"
        >
          <span className="text-neutral-400">{fromYear ? fromYear : "Not Selected"}</span>
          <ChevronDown
            className={`w-5 h-5 ml-2 transition-transform duration-300 ${
              open ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>

        {open && (
          <ul className="absolute mt-2 w-full bg-neutral-700 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50 text-white">
            <li
              onClick={() => {
                onChange(null);
                setOpen(false);
              }}
              className={`px-4 py-2 hover:bg-rose-600 cursor-pointer ${
                fromYear === null ? "bg-rose-700" : ""
              }`}
            >
              All Years
            </li>
            {years
              .filter((year) => !toYear || year <= toYear)
              .map((year) => (
                <li
                  key={year}
                  onClick={() => {
                    onChange(year);
                    setOpen(false);
                  }}
                  className={`px-4 py-2 hover:bg-rose-600 cursor-pointer ${
                    fromYear === year ? "bg-rose-700" : ""
                  }`}
                >
                  {year}
                </li>
              ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ReleaseYearFromDropdown;
