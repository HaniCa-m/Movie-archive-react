import React, { useEffect, useState } from "react";

interface Genre {
  id: number;
  name: string;
}

interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  vote_average: number;
  genre_ids: number[];
  genres?: Genre[];
  runtime?: number;
}

const API_KEY = "746e69ba10f04f47b65265450b98768b";

const SuggestedComedySlider: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxCardsToShow = 5;
  const maxCardsTotal = 15;
  const [genreMap, setGenreMap] = useState<{ [key: number]: string }>({});

  const fetchGenres = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`
      );
      const data = await res.json();
      const map: { [key: number]: string } = {};
      data.genres.forEach((g: Genre) => {
        map[g.id] = g.name;
      });
      setGenreMap(map);
    } catch (error) {
      console.error("Failed to fetch genres:", error);
    }
  };

  const fetchComedyMovies = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=35&sort_by=popularity.desc&language=en-US&page=1`
      );
      const data = await res.json();
      const popularComedies = data.results.slice(0, maxCardsTotal);

      const detailedMovies = await Promise.all(
        popularComedies.map(async (movie: Movie) => {
          try {
            const detailRes = await fetch(
              `https://api.themoviedb.org/3/movie/${movie.id}?api_key=${API_KEY}&language=en-US`
            );
            const detailData = await detailRes.json();
            return {
              ...movie,
              runtime: detailData.runtime,
              genres: detailData.genres,
            };
          } catch (err) {
            console.error("Failed to fetch movie detail for", movie.id);
            return movie;
          }
        })
      );

      setMovies(detailedMovies);
    } catch (error) {
      console.error("Failed to fetch comedy movies:", error);
    }
  };

  useEffect(() => {
    fetchGenres();
    fetchComedyMovies();
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev < movies.length - maxCardsToShow ? prev + 1 : prev
    );
  };

  return (
    <div className="relative w-full p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl text-white font-bold">Comedy Movies and Series</h2>
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            className="bg-neutral-800 px-4 py-2 rounded-full"
            aria-label="Previous Slide"
          >
            <img src="/img/formkit--left.png" alt="Prev" />
          </button>
          <button
            onClick={nextSlide}
            className="bg-neutral-800 px-4 py-2 rounded-full"
            aria-label="Next Slide"
          >
            <img src="/img/formkit--right.png" alt="Next" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-5 overflow-hidden justify-between gap-4">
        {movies
          .slice(currentIndex, currentIndex + maxCardsToShow)
          .map((movie) => (
            <div key={movie.id} className="relative w-64 flex-shrink-0">
              <div className="relative group rounded-lg overflow-hidden">
                <img
                  src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                  alt={movie.title}
                  className="rounded-lg"
                />
                <div className="absolute text-center inset-0 bg-black/70 text-white opacity-0 group-hover:opacity-100 transition p-3 flex flex-col justify-center">
                  <span className="text-lg font-semibold mb-2">Overview</span>
                  <p className="text-sm mb-2 line-clamp-3">{movie.overview}</p>
                  <p className="text-xs flex flex-col text-center">
                    <span className="font-bold text-lg">Genre{" "}</span>
                    {movie.genres
                      ? movie.genres.map((g) => g.name).join(", ")
                      : movie.genre_ids
                      ? movie.genre_ids
                          .map((id) => genreMap[id])
                          .filter(Boolean)
                          .join(", ")
                      : "Unknown"}
                  </p>
                </div>
              </div>
              <div className="flex bg-neutral-800 shadow-2xl rounded-md justify-between text-xs text-gray-400 py-2 px-4">
                <p className="flex items-center text-white">
                  <img
                    className="mr-2 w-4 h-4"
                    src="/img/cib--imdb.png"
                    alt="IMDb"
                  />
                  {movie.vote_average.toFixed(1)}
                </p>
                <p className="flex items-center text-white">
                  <img
                    className="mr-2 w-4 h-4"
                    src="/img/fluent-emoji-high-contrast--four-oclock.png"
                    alt="Duration"
                  />
                  {movie.runtime
                    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
                    : "N/A"}
                </p>
              </div>
              <div className="mt-1 text-center font-medium text-white">
                {movie.title}
              </div>
            </div>
          ))}
      </div>
      <div className="mt-6 text-center">
        <a
          href="#"
          className="inline-flex items-center border-2 border-sky-500 text-sky-500 px-6 py-2 rounded-md hover:border-sky-600"
        >
          <span>More</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            className="ml-2 mt-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default SuggestedComedySlider;
