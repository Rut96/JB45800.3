import { useForm } from "react-hook-form";
import "./UpdateMovie.css";
import { MovieModel } from "../../../Models/MovieModel";
import { useEffect } from "react";
import { movieService } from "../../../Services/MovieService";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";

export function UpdateMovie() {

    const { register, handleSubmit, setValue } = useForm<MovieModel>();

    const navigate = useNavigate();

    const params = useParams();
    const movieId = +params.movieId;

    // const [movieImg, setMovieImg] = useState<string>();
    const movie = useSelector((state: AppState) => state.movies.find(m => m.id === movieId));


    useEffect(() => {
        movieService.getOneMovie(movieId)
            .then(movie => {
                setValue("title", movie.title);
                setValue("year", movie.year);
                setValue("genre", movie.genre);
                setValue("director", movie.director);
                setValue("rating", movie.rating);
                // setMovieImg(movie.imageUrl);
                // setValue("image", movie.image);
            })

    },[])

    async function send(movie: MovieModel) {
        movie.id = movieId;
        movie.image = (movie.image as unknown as FileList)[0];
        await movieService.updateMovie(movie);
        alert("Movie updated successfully!");
        navigate("/movies/" + movieId);
    }

    return (
        <div className="UpdateMovie">

            <form onSubmit={handleSubmit(send)}>
                <label>Title</label>
                <input type="text" {...register("title")} />


                <label>Year</label>
                <input type="number" {...register("year")} />

                <label>Genre</label>
                <input type="text" {...register("genre")} />

                <label>Director</label>
                <input type="text" {...register("director")} />

                <label>Rating</label>
                <input type="number" {...register("rating")} />

                <label>Image</label>
                {movie?.imageUrl && <img src={movie.imageUrl} alt={movie.title} className="preview" />}
                <input type="file" accept="image/" {...register("image")} />

                <button type="submit">Update Movie</button>
            </form>

        </div>
    );
}
