import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import axios from "axios";
import ReleaseYearFromDropdown from "./ReleaseYearFromDropdown";
import ReleaseYearToDropdown from "./ReleaseYearToDropdown";
import FilterButtons from "./FilterButtons";
import SortDropdown from "./SortDropdown";

interface Genre {
  id: number;
  name: string;
}

interface Country {
  iso_3166_1: string;
  english_name: string;
}

interface Actor {
  id: number;
  name: string;
}

interface Director {
  id: number;
  name: string;
}

export default function AdvancedSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [fromYear, setFromYear] = useState<number | null>(null);
const [toYear, setToYear] = useState<number | null>(null);
 const [sortBy, setSortBy] = useState("popularity.desc");

  // فرضا این تابع می‌تونه درخواست API بزنه
  function fetchMovies() {
    console.log("Fetch movies sorted by:", sortBy);}
    const sortOptions = [
  { value: "popularity.desc", label: "Popularity Descending" },
  { value: "popularity.asc", label: "Popularity Ascending" },
  { value: "release_date.desc", label: "Release Date Descending" },
  { value: "release_date.asc", label: "Release Date Ascending" },
  { value: "vote_average.desc", label: "Vote Average Descending" },
  { value: "vote_average.asc", label: "Vote Average Ascending" },
];



  // Genre dropdown
  const [genreDropdownOpen, setGenreDropdownOpen] = useState(false);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [genreSearch, setGenreSearch] = useState("");
  const [loadingGenres, setLoadingGenres] = useState(false);
  const [genreError, setGenreError] = useState<string | null>(null);

  // Country dropdown
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [countries, setCountries] = useState<Country[]>([]);
  const [countrySearch, setCountrySearch] = useState("");
  const [loadingCountries, setLoadingCountries] = useState(false);
  const [countryError, setCountryError] = useState<string | null>(null);

  // Actor dropdown
  const [actorDropdownOpen, setActorDropdownOpen] = useState(false);
  const [actors, setActors] = useState<Actor[]>([]);
  const [selectedActor, setSelectedActor] = useState<Actor | null>(null);
  const [actorSearch, setActorSearch] = useState("");
  const [loadingActors, setLoadingActors] = useState(false);
  const [actorError, setActorError] = useState<string | null>(null);

  // Director dropdown
  const [directorDropdownOpen, setDirectorDropdownOpen] = useState(false);
  const [directors, setDirectors] = useState<Director[]>([]);
  const [selectedDirector, setSelectedDirector] = useState<Director | null>(null);
  const [directorSearch, setDirectorSearch] = useState("");
  const [loadingDirectors, setLoadingDirectors] = useState(false);
  const [directorError, setDirectorError] = useState<string | null>(null);

  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  // Genre functions
  const toggleGenreDropdown = () => {
    setGenreDropdownOpen((prev) => !prev);
    setGenreSearch("");
  };
  const handleSelectGenre = (genre: Genre | null) => {
    setSelectedGenre(genre);
    setGenreDropdownOpen(false);
    setGenreSearch("");
  };
  const filteredGenres = genres.filter((genre) =>
    genre.name.toLowerCase().includes(genreSearch.toLowerCase())
  );

  // Country functions
  const toggleCountryDropdown = () => {
    setCountryDropdownOpen((prev) => !prev);
    setCountrySearch("");
  };
  const handleSelectCountry = (country: Country | null) => {
    setSelectedCountry(country);
    setCountryDropdownOpen(false);
    setCountrySearch("");
  };
  const filteredCountries = countries.filter((c) =>
    c.english_name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  // Actor functions
  const toggleActorDropdown = () => {
    setActorDropdownOpen((prev) => !prev);
    setActorSearch("");
  };
  const handleSelectActor = (actor: Actor | null) => {
    setSelectedActor(actor);
    setActorDropdownOpen(false);
    setActorSearch("");
  };
  const filteredActors = actors.filter((actor) =>
    actor.name.toLowerCase().includes(actorSearch.toLowerCase())
  );

  // Director functions
  const toggleDirectorDropdown = () => {
    setDirectorDropdownOpen((prev) => !prev);
    setDirectorSearch("");
  };
  const handleSelectDirector = (director: Director | null) => {
    setSelectedDirector(director);
    setDirectorDropdownOpen(false);
    setDirectorSearch("");
  };
  const filteredDirectors = directors.filter((director) =>
    director.name.toLowerCase().includes(directorSearch.toLowerCase())
  );

  // Fetch genres from TMDB
  useEffect(() => {
    const fetchGenres = async () => {
      setLoadingGenres(true);
      setGenreError(null);
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}&language=en-US`
        );
        setGenres(res.data.genres);
      } catch (error) {
        console.error("Failed to fetch genres", error);
        setGenreError("Failed to load genres");
      } finally {
        setLoadingGenres(false);
      }
    };
    fetchGenres();
  }, [apiKey]);

  // Fetch countries from TMDB
  useEffect(() => {
    const fetchCountries = async () => {
      setLoadingCountries(true);
      setCountryError(null);
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/configuration/countries?api_key=${apiKey}`
        );
        setCountries(res.data);
      } catch (error) {
        console.error("Failed to fetch countries", error);
        setCountryError("Failed to load countries");
      } finally {
        setLoadingCountries(false);
      }
    };
    fetchCountries();
  }, [apiKey]);

  // Fetch popular actors from TMDB
  useEffect(() => {
    const fetchActors = async () => {
      setLoadingActors(true);
      setActorError(null);
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/person/popular?api_key=${apiKey}&language=en-US&page=1`
        );
        const actorsData = res.data.results.map((a: any) => ({
          id: a.id,
          name: a.name,
        }));
        setActors(actorsData);
      } catch (error) {
        console.error("Failed to fetch actors", error);
        setActorError("Failed to load actors");
      } finally {
        setLoadingActors(false);
      }
    };
    fetchActors();
  }, [apiKey]);

  // Fetch popular directors from TMDB
  useEffect(() => {
    const fetchDirectors = async () => {
      setLoadingDirectors(true);
      setDirectorError(null);
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/person/popular?api_key=${apiKey}&language=en-US&page=2`
        );
        const directorsData = res.data.results.map((d: any) => ({
          id: d.id,
          name: d.name,
        }));
        setDirectors(directorsData);
      } catch (error) {
        console.error("Failed to fetch directors", error);
        setDirectorError("Failed to load directors");
      } finally {
        setLoadingDirectors(false);
      }
    };
    fetchDirectors();
  }, [apiKey]);

  return (
    <div className="w-full mb-8">
      <div
        className={`bg-neutral-800 px-4 py-3 text-white flex justify-between items-center gap-6 mt-16 rounded-t-lg ${
          isOpen ? "" : "rounded-b-lg"
        }`}
      >
        <h3 className="text-bold text-xl whitespace-nowrap">
          Advanced search for movies and series
        </h3>
        <button
          onClick={toggleDropdown}
          className="transition-transform duration-300"
          aria-label="Toggle advanced search"
        >
          <svg
            className={`transition-transform duration-300 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 20 20"
          >
            <path
              fill="#df2144"
              d="M10.103 12.778L16.81 6.08a.69.69 0 0 1 .99.012a.726.726 0 0 1-.012 1.012l-7.203 7.193a.69.69 0 0 1-.985-.006L2.205 6.72a.727.727 0 0 1 0-1.01a.69.69 0 0 1 .99 0z"
            />
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className="bg-neutral-600 p-6 rounded-b-lg text-white grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Genre Dropdown */}
          <div className="relative">
            <div className="flex items-center gap-4">
                <span>Genre</span>
            <button
              className="bg-neutral-700 text-rose-600 px-4 py-2 w-full flex justify-between items-center rounded-lg"
              onClick={toggleGenreDropdown}
            >
              <span className="text-neutral-400">{selectedGenre ? selectedGenre.name : "Select Genre"}</span>
              <ChevronDown size={24} />
            </button>
            </div>
            {genreDropdownOpen && (
              <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-neutral-700 p-2 shadow-lg">
                <input
                  type="text"
                  placeholder="Search genre..."
                  value={genreSearch}
                  onChange={(e) => setGenreSearch(e.target.value)}
                  className="w-full mb-2 rounded-md px-3 py-2 text-black"
                />
                {loadingGenres && <p>Loading genres...</p>}
                {genreError && <p>{genreError}</p>}
                {!loadingGenres && !genreError && (
                  <ul>
                    <li
                      key="all-genres"
                      onClick={() => handleSelectGenre(null)}
                      className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                    >
                      All Genres
                    </li>
                    {filteredGenres.map((genre) => (
                      <li
                        key={genre.id}
                        onClick={() => handleSelectGenre(genre)}
                        className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                      >
                        {genre.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Country Dropdown */}
          <div className="relative">
            <div className="flex items-center gap-4">
            <span>Country</span>
            <button
              className="bg-neutral-700 text-rose-600 px-4 py-2 w-full flex justify-between items-center rounded-lg"
              onClick={toggleCountryDropdown}
            >
              <span className="text-neutral-400">{selectedCountry ? selectedCountry.english_name : "Select Country"}</span>
              <ChevronDown size={24} />
            </button>
            </div>
            {countryDropdownOpen && (
              <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-neutral-700 p-2 shadow-lg">
                <input
                  type="text"
                  placeholder="Search country..."
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  className="w-full mb-2 rounded-md px-3 py-2 text-black"
                />
                {loadingCountries && <p>Loading countries...</p>}
                {countryError && <p>{countryError}</p>}
                {!loadingCountries && !countryError && (
                  <ul>
                    <li
                      key="all-countries"
                      onClick={() => handleSelectCountry(null)}
                      className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                    >
                      All Countries
                    </li>
                    {filteredCountries.map((country) => (
                      <li
                        key={country.iso_3166_1}
                        onClick={() => handleSelectCountry(country)}
                        className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                      >
                        {country.english_name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Actor Dropdown */}
          <div className="relative">
            <div className="flex items-center gap-4">
                <span>Actor</span>
            <button
              className="bg-neutral-700 text-rose-600 px-4 py-2 w-full flex justify-between items-center rounded-lg"
              onClick={toggleActorDropdown}
            >
              <span className="text-neutral-400">{selectedActor ? selectedActor.name : "Select Actor"}</span>
              <ChevronDown size={24} />
            </button>
            </div>
            
            {actorDropdownOpen && (
              <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-neutral-700 p-2 shadow-lg">
                <input
                  type="text"
                  placeholder="Search actor..."
                  value={actorSearch}
                  onChange={(e) => setActorSearch(e.target.value)}
                  className="w-full mb-2 rounded-md px-3 py-2 text-black"
                />
                {loadingActors && <p>Loading actors...</p>}
                {actorError && <p>{actorError}</p>}
                {!loadingActors && !actorError && (
                  <ul>
                    <li
                      key="all-actors"
                      onClick={() => handleSelectActor(null)}
                      className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                    >
                      All Actors
                    </li>
                    {filteredActors.map((actor) => (
                      <li
                        key={actor.id}
                        onClick={() => handleSelectActor(actor)}
                        className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                      >
                        {actor.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Director Dropdown */}
          <div className="relative">
            <div className="flex items-center gap-4">
                <span>Director</span>
                <button
              className="bg-neutral-700 text-rose-600 px-4 py-2 w-full flex justify-between items-center rounded-lg"
              onClick={toggleDirectorDropdown}
            >
              <span className="text-neutral-400">{selectedDirector ? selectedDirector.name : "Select Director"}</span>
              <ChevronDown size={24} />
            </button>
            </div>
            
            {directorDropdownOpen && (
              <div className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-neutral-700 p-2 shadow-lg">
                <input
                  type="text"
                  placeholder="Search director..."
                  value={directorSearch}
                  onChange={(e) => setDirectorSearch(e.target.value)}
                  className="w-full mb-2 rounded-md px-3 py-2 text-black"
                />
                {loadingDirectors && <p>Loading directors...</p>}
                {directorError && <p>{directorError}</p>}
                {!loadingDirectors && !directorError && (
                  <ul>
                    <li
                      key="all-directors"
                      onClick={() => handleSelectDirector(null)}
                      className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                    >
                      All Directors
                    </li>
                    {filteredDirectors.map((director) => (
                      <li
                        key={director.id}
                        onClick={() => handleSelectDirector(director)}
                        className="cursor-pointer px-2 py-1 hover:bg-neutral-500 rounded"
                      >
                        {director.name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
          <ReleaseYearFromDropdown
            fromYear={fromYear}
            toYear={toYear}
            onChange={setFromYear}
          />
          <ReleaseYearToDropdown
          fromYear={fromYear}
          toYear={toYear}
          onChange={setToYear}
          />
          <FilterButtons/>

             <SortDropdown
  label="Sort By"
  options={sortOptions}
  selectedValue={sortBy}
  onChange={setSortBy}
/>

<button onClick={fetchMovies} className="mt-4 px-4 py-2 bg-rose-600 text-white rounded">
        Apply Filter And Search
      </button>

   
        </div>
      )}
    </div>
  );
}
