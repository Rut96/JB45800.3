import axios from "axios";
import { MovieModel } from "../Models/MovieModel";
import { appConfig } from "../Utils/AppConfig";
import { store } from "../Redux/Store";
import { movieActions } from "../Redux/MovieSlice";

class MovieService {

    public async getAllMovies(): Promise<MovieModel[]> {
        if (store.getState().movies.length > 0) {
            return store.getState().movies;
        }

        const response = await axios.get<MovieModel[]>(appConfig.moviesUrl)
        const movies = response.data;

        const action = movieActions.initMovies(movies);
        store.dispatch(action);

        return movies;
    }

    public async getOneMovie(movieId: number): Promise<MovieModel> {
        const response = await axios.get<MovieModel>(`${appConfig.moviesUrl}/${movieId}`)
        const movie = response.data;
        return movie;
    }

    public async addMovie(movie: MovieModel): Promise<void> {

        const formData = new FormData();
        formData.append("title", movie.title);
        formData.append("year", movie.year.toString());
        formData.append("genre", movie.genre);
        formData.append("director", movie.director);
        formData.append("rating", movie.rating.toString());
        formData.append("description", movie.description);
        formData.append("image", movie.image);

        const response = await axios.post(appConfig.moviesUrl, formData);
        const dbMovie = response.data;

        const action = movieActions.addMovie(dbMovie);
        store.dispatch(action);
    }

    public async updateMovie(movie: MovieModel): Promise<void> {

        const formData = new FormData();
        formData.append("title", movie.title);
        formData.append("year", movie.year.toString());
        formData.append("genre", movie.genre);
        formData.append("director", movie.director);
        formData.append("rating", movie.rating.toString());
        formData.append("description", movie.description);
        formData.append("image", movie.image);

        const response = await axios.put(`${appConfig.moviesUrl}/${movie.id}`, formData)
        const dbMovie = response.data;

        const action = movieActions.updateMovie(dbMovie);
        store.dispatch(action);
    }

    public async deleteMovie(movieId: number): Promise<void> {
        await axios.delete(`${appConfig.moviesUrl}/${movieId}`)

        const action = movieActions.deleteMovie(movieId);
        store.dispatch(action);
    }
}

export const movieService = new MovieService();
