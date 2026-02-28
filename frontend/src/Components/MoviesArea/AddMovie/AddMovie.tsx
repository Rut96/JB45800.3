import { useForm } from "react-hook-form";
import "./AddMovie.css";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { useNavigate } from "react-router-dom";
import { notify } from "../../../Utils/Notyf";

export function AddMovie() {

    const { register, handleSubmit } = useForm<MovieModel>();

    const navigate = useNavigate();

    async function send(movie: MovieModel) {
        movie.image = (movie.image as unknown as FileList)[0];
        await movieService.addMovie(movie);
        notify.success("Movie added successfully!");
        navigate("/movies");
    }

    return (
        <div className="AddMovie">
            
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
                <input type="file" accept="image/" {...register("image")} />

                <button type="submit">Add Movie</button>
            </form>

        </div>
    );
}
