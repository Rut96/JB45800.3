import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MovieModel } from "../Models/MovieModel";


export function initMovies(currentState: MovieModel[], action: PayloadAction<MovieModel[]>): MovieModel[] {
    const newState = action.payload;
    return newState;
}

export function addMovie(currentState: MovieModel[], action: PayloadAction<MovieModel>): MovieModel[] {
    const newState = [...currentState];
    newState.push(action.payload);
    return newState;
}

export function updateMovie(currentState: MovieModel[], action: PayloadAction<MovieModel>): MovieModel[] {
    const newState = [...currentState];
    const index = newState.findIndex(m => m.id === action.payload.id);
    newState[index] = action.payload;
    return newState;
}

export function deleteMovie(currentState: MovieModel[], action: PayloadAction<number>): MovieModel[] {
    const newState = [...currentState];
    const index = newState.findIndex(m => m.id === action.payload);
    newState.splice(index, 1);
    return newState;
}

export const moviesReducer = createSlice({
    name: "Movies",
    initialState: [] as MovieModel[],
    reducers: { initMovies, addMovie, updateMovie, deleteMovie }
});

export const movieActions = moviesReducer.actions;