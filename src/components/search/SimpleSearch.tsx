import { useState } from "react";
import tmdb from "../../api/tmdb";

interface SearchResult {
  id: number;
  title: string;
  release_date: string;
  poster_path: string | null;
}

export default function SimpleSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const res = await tmdb.get("/search/movie", {
        params: { query, language: "en-US" },
      });
      setResults(res.data.results);
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  return (
    <div className="bg-neutral-800 px-4 py-3 text-white flex flex-col gap-6 rounded-lg mt-16">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h3 className="text-bold text-xl whitespace-nowrap">
          Simple search for movies and series
        </h3>

        <form
          onSubmit={handleSearch}
          className="relative w-full md:w-[1000px] max-w-md bg-neutral-600 flex rounded-lg"
        >
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-rose-600 pointer-events-none"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>

          <input
            type="text"
            placeholder="Anything you are considering..."
            className="w-full pl-10 pr-4 py-2 focus:outline-none bg-neutral-600 rounded-lg text-white"
            value={query}
            onChange={(e) => {
              const value = e.target.value;
              setQuery(value);
              if (value.trim() === "") setResults([]);
            }}
          />

          <button
            type="submit"
            className="bg-rose-600 py-1 px-4 m-2 rounded-lg"
          >
            Search
          </button>

          {results.length > 0 && (
            <div className="absolute left-0 top-full mt-2 bg-neutral-700 rounded-lg shadow-lg w-full max-h-[150px] overflow-y-auto z-10">
              {results.slice(0, 10).map((movie) => (
                <div
                  key={movie.id}
                  className="flex items-center gap-4 p-3 border-b border-neutral-600 hover:bg-neutral-600 transition"
                >
                  {movie.poster_path && (
                    <img
                      src={`https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                      alt={movie.title}
                      className="w-12 h-18 object-cover rounded"
                    />
                  )}
                  <div>
                    <h4 className="text-sm font-semibold">{movie.title}</h4>
                    <p className="text-xs text-neutral-300">
                      Release Date: {movie.release_date || "N/A"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
