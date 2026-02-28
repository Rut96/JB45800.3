import "./Home.css";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";

export function Home() {

    const movies = useSelector((state: AppState) => state.movies)

    return (
        <div className="Home">
            <div className="gallery">
                {movies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}
