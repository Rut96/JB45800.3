import { useEffect, useState } from "react";
import "./Movies.css";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";

export function Movies() {

    const navigate = useNavigate();

    // const [movies, setMovies] = useState<MovieModel[]>([]);

    const movies = useSelector((state: AppState) => state.movies)


    const [filteredMovies, setFilteredMovies] = useState<MovieModel[]>([]);
    const [searchText, setSearchText] = useState<string>("");
    const [selectedGenre, setSelectedGenre] = useState<string>("");

    const [genres, setGenres] = useState<string[]>([]);

    useEffect(() => {
        movieService.getAllMovies()
            .then(movies => {
                // setMovies(movies)
                setFilteredMovies(movies)

                const uniqueGenres: string[] = [];
                movies.forEach(m => {
                    if (!uniqueGenres.includes(m.genre)) {
                        uniqueGenres.push(m.genre);
                    }
                });

                setGenres(uniqueGenres);
            })
            .catch(err => console.log(err));
    }, [])


    function handleFilter() {
        let result = movies;
        if (searchText) {
            result = result.filter(m => m.title.toLowerCase().includes(searchText.toLowerCase()));
        }
        if (selectedGenre) {
            result = result.filter(m => m.genre.toLowerCase() === selectedGenre.toLowerCase());
        }
        setFilteredMovies(result);
    }

    function goToAdd() {
        navigate("/movies/add");
    }



    return (
        <div className="Movies">

            <div className="filter-bar">
                <button onClick={goToAdd}>+</button>
                <input type="text" placeholder="Search..." onChange={e => setSearchText(e.target.value)} />
                <select onChange={e => setSelectedGenre(e.target.value)}>
                    <option value="">All Genres</option>
                    {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                <button onClick={handleFilter}>Filter</button>
            </div>

            <div className="movies-container">
                {filteredMovies.map(movie => <MovieCard key={movie.id} movie={movie} />)}
            </div>

        </div>
    );
}
