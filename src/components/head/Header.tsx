import MovieSlider from "./MovieSlider";
import Navbar from "./Navbar";

export default function Header(){
    return(
        <div className="relative w-full h-[100vh] overflow-hidden">
      <MovieSlider/>
      <div className="absolute top-0 w-full z-10">
        <Navbar />
      </div>
    </div>
    )
}