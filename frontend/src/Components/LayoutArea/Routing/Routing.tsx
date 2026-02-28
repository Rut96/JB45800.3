import { Navigate, Route, Routes } from "react-router-dom";
import "./Routing.css";
import { Home } from "../../PagesArea/Home/Home";
import { Movies } from "../../PagesArea/Movies/Movies";
import { Page404 } from "../../PagesArea/Page404/Page404";
import { MovieDetails } from "../../MoviesArea/MovieDetails/MovieDetails";
import { AddMovie } from "../../MoviesArea/AddMovie/AddMovie";
import { UpdateMovie } from "../../MoviesArea/UpdateMovie/UpdateMovie";

export function Routing() {
    return (
        <div className="Routing">
            <Routes>
                <Route path="/" element={<Navigate to={'/home'}/>} />
                <Route path="/home" element={<Home />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/movies/:movieId" element={<MovieDetails />} />
                <Route path="/movies/add" element={<AddMovie />} />
                <Route path="/movies/update/:movieId" element={<UpdateMovie />} />
                <Route path="*" element={<Page404 />} />
            </Routes>
        </div>
    );
}
