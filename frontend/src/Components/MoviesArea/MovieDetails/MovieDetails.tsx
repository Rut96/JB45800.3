import { useNavigate, useParams } from "react-router-dom";
import "./MovieDetails.css";
import { useEffect } from "react";
import { movieService } from "../../../Services/MovieService";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";

export function MovieDetails() {

    const params = useParams();
    const movieId = +params.movieId;
    const navigate = useNavigate();

    // const [movie, setMovie] = useState<MovieModel>();
    const movie = useSelector((state: AppState) => state.movies.find(m => m.id === movieId));
    

    useEffect(() => {
        movieService.getOneMovie(movieId)
            // .then(movie => setMovie(movie))
            .catch(err => console.log(err));
    }, []);

    function goToUpdate() {
        navigate(`/movies/update/${movieId}`);
    }

    async function deleteMovie() {
        try{
            const sure = window.confirm("Are you sure you want to delete this movie?");
            if(!sure) return;
            await movieService.deleteMovie(movieId);
            alert("Movie deleted successfully!");
            navigate("/movies");
        }catch(err){
            console.log(err);
        }
    }

    return (
        <div className="MovieDetails">
            {movie ? (
                <div className="details-card">
                    <div className="poster-section">
                        <img src={movie.imageUrl} alt={movie.title} className="poster" />
                    </div>
                    <div className="info-section">
                        <h2 className="title">{movie.title}</h2>

                        <div className="meta">
                            <span className="badge year-badge">{movie.year}</span>
                            <span className="badge genre-badge">{movie.genre}</span>
                            <span className="rating">⭐ {movie.rating}</span>
                        </div>

                        <div className="director">
                            <span className="label">Director</span>
                            <span>{movie.director}</span>
                        </div>

                        <p className="description">{movie.description}</p>

                        <div className="actions">
                            <button className="btn btn-back" onClick={() => navigate("/movies")}>← Back</button>
                            <button className="btn btn-edit" onClick={goToUpdate}>Update</button>
                            <button className="btn btn-delete" onClick={deleteMovie}>Delete</button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Loading movie...</p>
                </div>
            )}
        </div>
    );
}
