import { configureStore } from "@reduxjs/toolkit";
import { MovieModel } from "../Models/MovieModel";
import { moviesReducer } from "./MovieSlice";

export type AppState = {
    movies: MovieModel[];
}

export const store = configureStore<AppState>({
    reducer: {
        movies: moviesReducer.reducer
    }

})