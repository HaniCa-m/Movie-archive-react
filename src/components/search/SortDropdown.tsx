import { useState, useEffect } from "react";
import { ChevronDown } from "react-feather";

interface SortOption {
  label: string;
  value: string;
}

interface SortDropdownProps {
  label: string; // عنوان کنار دکمه، مثلا "Sort By"
  options: SortOption[];
  selectedValue: string;
  onChange: (value: string) => void;
}

export default function SortDropdown({
  label,
  options,
  selectedValue,
  onChange,
}: SortDropdownProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredOptions = options.filter((opt) =>
    opt.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (!target.closest(".sort-dropdown-container")) {
        setDropdownOpen(false);
        setSearchTerm("");
      }
    }
    if (dropdownOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);
  const selectedOption = options.find((opt) => opt.value === selectedValue);

  return (
    <div className="relative">
      <div className="flex gap-4">
        <span className="text-white">Sort</span>
        <button
          type="button"
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="bg-neutral-700 text-rose-600 px-4 py-2 w-full flex justify-between items-center rounded-lg"
        >
          <span className="text-neutral-400">
            {selectedOption ? selectedOption.label : "Select..."}
          </span>
          <ChevronDown size={24} />
        </button>
      </div>

      {dropdownOpen && (
        <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-neutral-700 p-2 shadow-lg">
          <input
            type="text"
            placeholder={`Search ${label.toLowerCase()}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full mb-2 rounded-md px-3 py-2 text-black"
          />
          {filteredOptions.length === 0 && (
            <p className="text-neutral-400">No results found.</p>
          )}
          <ul>
            {filteredOptions.map((opt) => (
              <li
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setDropdownOpen(false);
                  setSearchTerm("");
                }}
                className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
              >
                {opt.label}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
