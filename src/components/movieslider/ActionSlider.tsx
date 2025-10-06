import { useEffect, useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import tmdb from "../../api/tmdb";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

interface Genre {
  id: number;
  name: string;
}

interface Movie {
  id: number;
  title: string;
  backdrop_path: string;
  release_date: string;
  overview: string;
  genres: Genre[];
  runtime: number;
  vote_average: number;
}

export default function ActionSlider() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await tmdb.get("/discover/movie", {
          params: {
            language: "en-US",
            with_genres: "28",  // 28 = Action genre ID
            sort_by: "popularity.desc",
            page: 1,
          },
        });

        // فقط 7 فیلم اکشن برتر رو بگیر
        const movieList = res.data.results.slice(8, 15);

        const detailedMovies = await Promise.all(
          movieList.map(async (movie: any) => {
            const detailRes = await tmdb.get(`/movie/${movie.id}`, {
              params: { language: "en-US" },
            });
            return {
              id: movie.id,
              title: movie.title,
              backdrop_path: movie.backdrop_path,
              release_date: detailRes.data.release_date,
              overview: detailRes.data.overview,
              genres: detailRes.data.genres,
              runtime: detailRes.data.runtime,
              vote_average: detailRes.data.vote_average,
            };
          })
        );

        setMovies(detailedMovies);
      } catch (err) {
        console.error("Error retrieving action movies slider:", err);
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className="w-full z-10 relative my-16">
      <Swiper
        modules={[Autoplay, Navigation]}
        autoplay={{ delay: 4000 }}
        loop={movies.length > 1}
        spaceBetween={10}
        slidesPerView={1}
        navigation={{
          prevEl: prevRef.current,
          nextEl: nextRef.current,
        }}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
          // @ts-ignore
          swiper.params.navigation.prevEl = prevRef.current;
          // @ts-ignore
          swiper.params.navigation.nextEl = nextRef.current;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="w-full h-[250px] md:h-[500px]"
      >
        {movies.map((movie) => (
          <SwiperSlide key={movie.id}>
            <div
              className="h-full bg-cover bg-center flex items-center p-4 text-white"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
              }}
            >
              <div className="bg-black/40 p-8 rounded max-w-md text-sm md:text-base my-10">
                <h2 className="text-xl md:text-3xl font-extrabold">
                  {movie.title} ({movie.release_date?.split("-")[0]})
                </h2>
                <span className="text-xl text-white">Overview </span>
                <p className="line-clamp-4 text-neutral-300">{movie.overview}</p>
                <p className="mb-6 text-center text-neutral-300">
                  <h6 className="text-xl text-white ">Genres</h6>
                  {movie.genres.map((g) => g.name).join(", ")}
                </p>
                <div className="text-center flex justify-center gap-8">
                  <p className="text-center flex items-center gap-2">
                    <img className="mr-2" src="/img/cib--imdb.png" alt="" />
                    <span className="font-bold text-yellow-500 text-xl">
                      {movie.vote_average}
                    </span>
                    /10
                  </p>
                  <p className="text-center flex items-center">
                    <img
                      className="mr-2"
                      src="/img/fluent-emoji-high-contrast--four-oclock.png"
                      alt=""
                    />
                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                  </p>
                </div>
                <div className="text-center mt-6">
                  <a className="bg-rose-600 py-2 px-16 rounded" href="#">
                    View and download in all qualities.
                  </a>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center gap-6 z-20">
        <button
          ref={prevRef}
          className="bg-neutral-700 px-4 py-2 rounded-full transition mt-20"
          aria-label="Previous Slide"
        >
          <img src="/img/formkit--left.png" alt="Prev" />
        </button>

        <div className="flex gap-4 mt-20">
          {movies.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                if (swiperRef.current) {
                  swiperRef.current.slideToLoop(i);
                }
              }}
              className={`w-4 h-4 rounded-full transition-all duration-100
                ${i === activeIndex
                  ? "bg-rose-600 scale-125 border-2 border-rose-600 shadow-[0_0_12px_7px_rgba(255,0,100,0.7)]"
                  : "bg-rose-600 hover:opacity-80"
                }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <button
          ref={nextRef}
          className="bg-neutral-700 px-4 py-2 rounded-full transition  mt-20"
          aria-label="Next Slide"
        >
          <img src="/img/formkit--right.png" alt="Next" />
        </button>
      </div>
    </div>
  );
}
