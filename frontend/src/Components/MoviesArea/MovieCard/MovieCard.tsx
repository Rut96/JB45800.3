import { useNavigate } from "react-router-dom";
import { MovieModel } from "../../../Models/MovieModel";
import "./MovieCard.css";

type MovieCardProps = {
    movie: MovieModel
}

export function MovieCard(props: MovieCardProps) {

    const navigate = useNavigate();

    function goToDetails() {
        navigate(`/movies/${props.movie.id}`);
    }

    return (
        <div className="MovieCard">
            <div className="card-image-container">
                <img src={props.movie.imageUrl} alt={props.movie.title} />
            </div>
            <div className="card-body">
                <div className="card-header">
                    <h5 className="card-title">{props.movie.title}</h5>
                    <span className="card-year">{props.movie.year}</span>
                </div>
                <div className="card-meta">
                    <span className="card-genre">{props.movie.genre}</span>
                    <span className="card-rating">⭐ {props.movie.rating}</span>
                </div>
                <p className="card-description">{props.movie.description}</p>
                <button onClick={goToDetails}>See Details</button>
            </div>
        </div>
    );
}
