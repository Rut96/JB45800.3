# Building a React Movie App — Step-by-Step Guide

> **Note:** The `.env` files are included in this repository for educational purposes, so you can see an example of the environment configuration. In a real-world project, `.env` files should be added to `.gitignore` and never committed to version control, as they may contain sensitive information (API keys, secrets, passwords, etc.).

---

## Table of Contents

1. [Project Setup](#1-project-setup)
2. [Layout & Routing](#2-layout--routing)
3. [Data Layer](#3-data-layer)
4. [Home Page — Movie Gallery](#4-home-page--movie-gallery)
5. [Movies Page — Filtering & Search](#5-movies-page--filtering--search)
6. [Movie Details Page](#6-movie-details-page)
7. [Add Movie — Form with react-hook-form](#7-add-movie--form-with-react-hook-form)
8. [Update Movie](#8-update-movie)
9. [Delete Movie](#9-delete-movie)

**Part 2: Redux**

10. [Redux Setup](#10-redux-setup)
11. [Wrap the App with Provider](#11-wrap-the-app-with-provider)
12. [Update MovieService to Use Redux](#12-update-movieservice-to-use-redux)
13. [Replace useState with useSelector in Components](#13-replace-usestate-with-useselector-in-components)

**Part 3: Authentication**

14. [Auth Endpoints in AppConfig](#14-auth-endpoints-in-appconfig)
15. [Axios Interceptor — Auto-Attach the Token](#15-axios-interceptor--auto-attach-the-token)
16. [Register the Interceptor in main.tsx](#16-register-the-interceptor-in-maintsx)
17. [Auth Models](#17-auth-models)
18. [UserSlice — Redux State for Auth](#18-userslice--redux-state-for-auth)
19. [UserService — Register, Login, Logout](#19-userservice--register-login-logout)
20. [Login & Register Components](#20-login--register-components)
21. [Add Auth Routes](#21-add-auth-routes)
22. [UserMenu Component](#22-usermenu-component)
23. [Role-Based Access — Hide Buttons from Non-Admins](#23-role-based-access--hide-buttons-from-non-admins)
24. [Route Protection — Redirect Unauthorized Users](#24-route-protection--redirect-unauthorized-users)

---

## 1. Project Setup

### Scaffold with Vite

Create a new React + TypeScript project using Vite:

```bash
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
```

In `package.json`, add a convenience script so you can run the dev server with `npm start`:

```json
"scripts": {
  "start": "vite",
  ...
}
```

### Folder structure

Inside `src/`, create the following folders to keep your code organized:

```
src/
├── Components/
│   ├── LayoutArea/    (Layout, Navbar, Footer, Routing)
│   ├── PagesArea/     (Home, Movies, Page404)
│   └── MoviesArea/    (MovieCard, MovieDetails, AddMovie, UpdateMovie)
├── Models/            (TypeScript classes/interfaces)
├── Services/          (API call logic)
└── Utils/             (Configuration, helpers)
```

Clean up the default Vite boilerplate — remove the default `App.tsx` and `App.css` content since we'll build everything from scratch.

### Sketch your pages first

Before writing any code, take a moment to sketch out what each page should look like. This helps you identify which components you need, how they're nested, and what data flows between them.

**Home Page:**

```
┌──────────────────────────────────────────────┐
│  NAVBAR                                      │
├──────────────────────────────────────────────┤
│                                              │
│  HERO SECTION                                │
│  ┌────────────────────────────────────────┐  │
│  │            gallery (?)                 │  │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │  │
│  │  │MOVIE │ │MOVIE │ │MOVIE │ │MOVIE │   │  │
│  │  │CARD  │ │CARD  │ │CARD  │ │CARD  │   │  │
│  │  └──────┘ └──────┘ └──────┘ └──────┘   │  │
│  └────────────────────────────────────────┘  │
│                                              │
│                                              │
│                                              │
│                                              │
│                                              │
├──────────────────────────────────────────────┤
│  FOOTER                                      │
└──────────────────────────────────────────────┘
```

**Movies Page:**

```
┌──────────────────────────────────────────────┐
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ FILTER BAR - search, sort, genre       │  │
│  └────────────────────────────────────────┘  │
│                                              │
│  ┌────────────────────────────────────────┐  │
│  │ MOVIES CONTAINER                       │  │
│  │                                        │  │
│  │  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐   │  │
│  │  │MOVIE │ │MOVIE │ │MOVIE │ │MOVIE │   │  │
│  │  │CARD  │ │CARD  │ │CARD  │ │CARD  │   │  │
│  │  └──────┘ └──────┘ └──────┘ └──────┘   │  │
│  │                                        │  │
│  └────────────────────────────────────────┘  │
│                                              │
└──────────────────────────────────────────────┘
```

These rough sketches make it much easier to plan your component tree — you can already see that you'll need a Navbar, a gallery of MovieCards, a filter bar, etc.

### Environment variables

Create a `.env` file in the `frontend/` root:

```
VITE_APP_BASE_URL=http://localhost:4000
```

Vite exposes environment variables prefixed with `VITE_` via `import.meta.env`. We'll use this to configure our API base URL.

---

## 2. Layout & Routing

### Layout component

The Layout component defines the overall page structure: a navbar at the top, main content in the middle, and a footer at the bottom. Using flexbox with `min-height: 100vh` ensures the footer stays at the bottom even when content is short.

Create `Components/LayoutArea/Layout/Layout.tsx`:

```tsx
import { Footer } from "../Footer/Footer";
import { Navbar } from "../Navbar/Navbar";
import { Routing } from "../Routing/Routing";
import "./Layout.css";

export function Layout() {
    return (
        <div className="Layout">
            <nav>
                <Navbar />
            </nav>
            <main>
                <Routing />
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}
```

Create a `Layout.css` file with styles that make the layout a flex column with `min-height: 100vh`, and set `flex: 1` on `main` so it stretches to fill available space.

### Navbar with NavLinks

`NavLink` from react-router-dom automatically adds an `active` class to the link that matches the current URL — perfect for highlighting the active page.

Create `Components/LayoutArea/Navbar/Navbar.tsx`:

```tsx
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export function Navbar() {
    return (
        <div className="Navbar">
            <NavLink to="/home">Home</NavLink>
            <NavLink to="/movies">Movies</NavLink>
        </div>
    );
}
```

Style the navbar with a dark background, horizontal links, and a highlight color (e.g. `#ff6347`) for the `.active` class.

### Footer

Create `Components/LayoutArea/Footer/Footer.tsx`:

```tsx
import "./Footer.css";

export function Footer() {
    const year = new Date().getFullYear();
    return (
        <div className="Footer">
            <p>All Rights Reserved © {year}</p>
        </div>
    );
}
```

### Routing setup

First, install react-router-dom:

```bash
npm i react-router-dom
npm i -D @types/react-router-dom
```

Create `Components/LayoutArea/Routing/Routing.tsx`:

```tsx
import { Navigate, Route, Routes } from "react-router-dom";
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
                <Route path="/" element={<Navigate to="/home" />} />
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
```

Key things to notice:
- The root path `/` redirects to `/home`
- `:movieId` is a URL parameter — we'll read it later with `useParams()`
- `*` catches any unmatched route and shows a 404 page

### Wire it up in main.tsx

Wrap the Layout in a `BrowserRouter` so routing works:

```tsx
import { createRoot } from "react-dom/client";
import "./index.css";
import { Layout } from "./Components/LayoutArea/Layout/Layout";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
    <BrowserRouter>
        <Layout />
    </BrowserRouter>
);
```

### Global styles (index.css)

Set up basic global styles in `index.css` — reset margins/padding, set a dark background, white text, and a clean font family:

```css
html, body, #root {
    margin: 0;
    padding: 0;
    height: 100%;
}

body {
    background-color: #1a1a1a;
    color: white;
    font-family: Arial, sans-serif;
}
```

---

## 3. Data Layer

Before we can display movies, we need three things: a configuration class to hold our API URL, a model to describe the shape of a movie, and a service to make HTTP requests.

### AppConfig

Create `Utils/AppConfig.ts`:

```tsx
class AppConfig {
    public readonly baseUrl = import.meta.env.VITE_APP_BASE_URL;
    public readonly moviesUrl = `${this.baseUrl}/api/movies`;
}

export const appConfig = new AppConfig();
```

We use a class with a singleton export so the config is created once and shared everywhere. The `moviesUrl` is built from the base URL, so if the backend address changes, you only update `.env`.

### MovieModel

Create `Models/MovieModel.ts`:

```tsx
export class MovieModel {
    public id: number;
    public title: string;
    public year: number;
    public genre: string;
    public director: string;
    public rating: number;
    public description: string;
    public image: File;
    public imageUrl: string;
}
```

> **Tip:** If TypeScript complains about uninitialized properties, add `"strictNullChecks": false` to your `tsconfig.json`. Alternatively, you can use `!` or `?` on each property.

The `image` property holds the uploaded File object (used when sending to the server), while `imageUrl` holds the URL string returned by the server (used for displaying images).

### MovieService — getAllMovies

Install axios for HTTP requests:

```bash
npm i axios
```

Create `Services/MovieService.ts`:

```tsx
import axios from "axios";
import { MovieModel } from "../Models/MovieModel";
import { appConfig } from "../Utils/AppConfig";

class MovieService {

    public async getAllMovies(): Promise<MovieModel[]> {
        const response = await axios.get<MovieModel[]>(appConfig.moviesUrl);
        const movies = response.data;
        return movies;
    }
}

export const movieService = new MovieService();
```

We'll add more methods (`getOneMovie`, `addMovie`, `updateMovie`, `deleteMovie`) as we build each feature.

---

## 4. Home Page — Movie Gallery

### Fetching movies with useState + useEffect

The Home page displays a gallery of all movies. We use `useState` to hold the movies array and `useEffect` to fetch them when the component mounts.

Create `Components/PagesArea/Home/Home.tsx`:

```tsx
import { useEffect, useState } from "react";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import "./Home.css";

export function Home() {

    const [movies, setMovies] = useState<MovieModel[]>([]);

    useEffect(() => {
        movieService.getAllMovies()
            .then(movies => setMovies(movies))
            .catch(err => alert(err.message));
    }, []);

    return (
        <div className="Home">
            <div className="gallery">
                {movies.map(movie => (
                    <div key={movie.id}>
                        <h3>{movie.title}</h3>
                        <p>{movie.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
```

**Why the empty `[]` in useEffect?** The second argument is the dependency array. An empty array means "run this effect only once, when the component first mounts." Without it, the effect would run on every render — causing infinite API calls!

### Extracting MovieCard (props pattern)

Rendering movie data directly inside Home works, but it makes the component hard to maintain. Let's extract a reusable `MovieCard` component and pass data via props.

Create `Components/MoviesArea/MovieCard/MovieCard.tsx`:

```tsx
import { useNavigate } from "react-router-dom";
import { MovieModel } from "../../../Models/MovieModel";
import "./MovieCard.css";

type MovieCardProps = {
    movie: MovieModel;
};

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
```

**What's happening here:**
- `MovieCardProps` is a type that defines what props this component expects — a single `movie` object.
- `useNavigate()` gives us a function to programmatically navigate to another route.
- When the user clicks "See Details", we navigate to `/movies/{id}`, which will render the MovieDetails component.

### Card structure

The card is split into visual sections:
- `card-image-container` — wraps the image (useful for hover zoom effects)
- `card-body` — contains all the text content
- `card-header` — title and year side by side
- `card-meta` — genre badge and rating
- `card-description` — movie description with text truncation

Style the card in `MovieCard.css` with a dark background, rounded corners, and hover effects (card lift, image zoom). Use `overflow: hidden` on the image container to keep the zoom effect contained.

### Update Home to use MovieCard

Now update Home to use the new MovieCard component:

```tsx
import { useEffect, useState } from "react";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";
import "./Home.css";

export function Home() {

    const [movies, setMovies] = useState<MovieModel[]>([]);

    useEffect(() => {
        movieService.getAllMovies()
            .then(movies => setMovies(movies))
            .catch(err => alert(err.message));
    }, []);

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
```

**Why `key={movie.id}`?** React uses keys to efficiently track which items in a list have changed. Always use a unique, stable identifier — the database ID is perfect for this.

### Gallery grid layout

Style the `.gallery` in `Home.css` using CSS Grid with `repeat(auto-fill, minmax(280px, 1fr))` — this creates a responsive grid that automatically adjusts the number of columns based on the available width. Add `max-width: 1400px` and `margin: 0 auto` to center the gallery on large screens.

---

## 5. Movies Page — Filtering & Search

The Movies page is similar to Home but adds filtering capabilities — a search input, a genre dropdown, and a filter button.

### Movies component with filter state

Create `Components/PagesArea/Movies/Movies.tsx`:

```tsx
import { useEffect, useState } from "react";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";
import { useNavigate } from "react-router-dom";
import "./Movies.css";

export function Movies() {

    const navigate = useNavigate();

    const [movies, setMovies] = useState<MovieModel[]>([]);
    const [filteredMovies, setFilteredMovies] = useState<MovieModel[]>([]);
    const [searchText, setSearchText] = useState<string>("");
    const [selectedGenre, setSelectedGenre] = useState<string>("");
    const [genres, setGenres] = useState<string[]>([]);

    useEffect(() => {
        movieService.getAllMovies()
            .then(movies => {
                setMovies(movies);
                setFilteredMovies(movies);

                // Extract unique genres from the data:
                const uniqueGenres: string[] = [];
                for (const movie of movies) {
                    if (!uniqueGenres.includes(movie.genre)) {
                        uniqueGenres.push(movie.genre);
                    }
                }
                setGenres(uniqueGenres);
            })
            .catch(err => alert(err.message));
    }, []);

    function handleFilter() {
        let result = movies;

        if (searchText) {
            result = result.filter(m =>
                m.title.toLowerCase().includes(searchText.toLowerCase())
            );
        }

        if (selectedGenre) {
            result = result.filter(m =>
                m.genre.toLowerCase() === selectedGenre.toLowerCase()
            );
        }

        setFilteredMovies(result);
    }

    return (
        <div className="Movies">
            <div className="filter-bar">
                <button onClick={() => navigate("/movies/add")}>+</button>
                <input
                    type="text"
                    placeholder="Search..."
                    onChange={e => setSearchText(e.target.value)}
                />
                <select onChange={e => setSelectedGenre(e.target.value)}>
                    <option value="">All Genres</option>
                    {genres.map(g => (
                        <option key={g} value={g}>{g}</option>
                    ))}
                </select>
                <button onClick={handleFilter}>Filter</button>
            </div>

            <div className="movies-container">
                {filteredMovies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}
```

### How the filtering works

We maintain two separate arrays:
- `movies` — the full list from the API (never changes after fetch)
- `filteredMovies` — the currently displayed subset

When the user clicks "Filter":
1. We start with the full `movies` array
2. If there's search text, we filter by title (case-insensitive)
3. If a genre is selected, we filter by genre
4. We set `filteredMovies` to the result

This approach means filters can be combined — search for "dark" in the "Action" genre.

### Dynamic genres from data

Instead of hardcoding genre options, we extract unique genres from the fetched movies. This way, the dropdown always reflects what's actually in the database:

```tsx
const uniqueGenres: string[] = [];
for (const movie of movies) {
    if (!uniqueGenres.includes(movie.genre)) {
        uniqueGenres.push(movie.genre);
    }
}
setGenres(uniqueGenres);
```

> **Alternative (shorter) approach:** `const uniqueGenres = [...new Set(movies.map(m => m.genre))];`

### Movies page styling

Style the Movies page in `Movies.css`:
- Use CSS Grid with `repeat(auto-fill, minmax(280px, 1fr))` for the `.movies-container`
- Center the `.filter-bar` with flexbox, add `flex-wrap` so it wraps on small screens
- Style inputs and selects with a dark theme, and use `#ff6347` as the accent color for focus states and buttons
- Add `max-width: 1400px` and `margin: 0 auto` to center the content

---

## 6. Movie Details Page

When a user clicks "See Details" on a MovieCard, they navigate to `/movies/:movieId`. This page shows the full movie info with update and delete actions.

### getOneMovie service method

Add a new method to `MovieService`:

```tsx
public async getOneMovie(movieId: number): Promise<MovieModel> {
    const response = await axios.get<MovieModel>(`${appConfig.moviesUrl}/${movieId}`);
    const movie = response.data;
    return movie;
}
```

### MovieDetails component

Create `Components/MoviesArea/MovieDetails/MovieDetails.tsx`:

```tsx
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import "./MovieDetails.css";

export function MovieDetails() {

    const params = useParams();
    const movieId = +params.movieId;
    const navigate = useNavigate();

    const [movie, setMovie] = useState<MovieModel>();

    useEffect(() => {
        movieService.getOneMovie(movieId)
            .then(movie => setMovie(movie))
            .catch(err => alert(err.message));
    }, []);

    function goToUpdate() {
        navigate(`/movies/update/${movieId}`);
    }

    async function deleteMovie() {
        try {
            const sure = window.confirm("Are you sure you want to delete this movie?");
            if (!sure) return;
            await movieService.deleteMovie(movieId);
            alert("Movie deleted successfully!");
            navigate("/movies");
        } catch (err: any) {
            alert(err.message);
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
                <p>Loading...</p>
            )}
        </div>
    );
}
```

**Key concepts:**
- `useParams()` extracts URL parameters. Since our route is `/movies/:movieId`, `params.movieId` gives us the ID from the URL.
- The `+` before `params.movieId` converts the string to a number.
- We use a ternary (`movie ? ... : ...`) to show a loading message while the data is being fetched.
- The delete and update handlers are defined here since this is where we have the movie context.

### Styling the details page

Style `MovieDetails.css` with a two-column layout (poster on the left, info on the right). Use flexbox or grid. Add distinct button styles for Back, Update, and Delete actions.

---

## 7. Add Movie — Form with react-hook-form

### Install react-hook-form

```bash
npm i react-hook-form
```

react-hook-form provides a lightweight way to handle form state, validation, and submission without excessive re-renders.

### addMovie service method

Since we're working with a real backend that handles file uploads, we use `FormData` to send the movie data including the image file:

```tsx
public async addMovie(movie: MovieModel): Promise<void> {
    const formData = new FormData();
    formData.append("title", movie.title);
    formData.append("year", movie.year.toString());
    formData.append("genre", movie.genre);
    formData.append("director", movie.director);
    formData.append("rating", movie.rating.toString());
    formData.append("description", movie.description);
    formData.append("image", movie.image);

    await axios.post(appConfig.moviesUrl, formData);
}
```

**Why FormData?** Regular JSON can't carry binary files. `FormData` is the standard way to send files over HTTP — it creates a `multipart/form-data` request that the backend can parse. Note that numeric values must be converted to strings with `.toString()`.

### AddMovie form component

Create `Components/MoviesArea/AddMovie/AddMovie.tsx`:

```tsx
import { useForm } from "react-hook-form";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { useNavigate } from "react-router-dom";
import "./AddMovie.css";

export function AddMovie() {

    const { register, handleSubmit } = useForm<MovieModel>();
    const navigate = useNavigate();

    async function send(movie: MovieModel) {
        movie.image = (movie.image as unknown as FileList)[0];
        await movieService.addMovie(movie);
        alert("Movie added successfully!");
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

                <label>Description</label>
                <textarea {...register("description")}></textarea>

                <label>Rating</label>
                <input type="number" step="0.1" min="0" max="10" {...register("rating")} />

                <label>Image</label>
                <input type="file" accept="image/*" {...register("image")} />

                <button type="submit">Add Movie</button>
            </form>
        </div>
    );
}
```

**How react-hook-form works here:**
- `register("title")` connects the input to the form state under the key `"title"`.
- `handleSubmit(send)` validates the form and calls `send` with the collected data.
- **The FileList trick:** File inputs give us a `FileList`, not a single `File`. We cast and grab the first item: `(movie.image as unknown as FileList)[0]`.

### Form styling

Style the form in `AddMovie.css` with a centered column layout, consistent input styling, and a submit button using `#ff6347` as the accent color.

---

## 8. Update Movie

The Update form is nearly identical to Add, but it pre-fills the fields with the existing movie data.

### updateMovie service method

Add to `MovieService`:

```tsx
public async updateMovie(movie: MovieModel): Promise<void> {
    const formData = new FormData();
    formData.append("title", movie.title);
    formData.append("year", movie.year.toString());
    formData.append("genre", movie.genre);
    formData.append("director", movie.director);
    formData.append("rating", movie.rating.toString());
    formData.append("description", movie.description);
    formData.append("image", movie.image);

    await axios.put(`${appConfig.moviesUrl}/${movie.id}`, formData);
}
```

### UpdateMovie component

Create `Components/MoviesArea/UpdateMovie/UpdateMovie.tsx`:

```tsx
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { useNavigate, useParams } from "react-router-dom";
import "./UpdateMovie.css";

export function UpdateMovie() {

    const { register, handleSubmit, setValue } = useForm<MovieModel>();
    const navigate = useNavigate();
    const params = useParams();
    const movieId = +params.movieId;

    const [movieImg, setMovieImg] = useState<string>();

    useEffect(() => {
        movieService.getOneMovie(movieId)
            .then(movie => {
                setValue("title", movie.title);
                setValue("year", movie.year);
                setValue("genre", movie.genre);
                setValue("director", movie.director);
                setValue("description", movie.description);
                setValue("rating", movie.rating);
                setMovieImg(movie.imageUrl);
            })
            .catch(err => alert(err.message));
    }, []);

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

                <label>Description</label>
                <textarea {...register("description")}></textarea>

                <label>Rating</label>
                <input type="number" step="0.1" min="0" max="10" {...register("rating")} />

                <label>Image</label>
                {movieImg && <img src={movieImg} alt="current" style={{ width: "200px", marginBottom: "10px" }} />}
                <input type="file" accept="image/*" {...register("image")} />

                <button type="submit">Update Movie</button>
            </form>
        </div>
    );
}
```

**Key differences from AddMovie:**
- We use `useParams()` to get the movie ID from the URL.
- `setValue()` from react-hook-form lets us programmatically fill in form fields. We call it inside `useEffect` after fetching the movie data.
- We store the current image URL in state (`movieImg`) so we can display a preview of the existing image above the file input.
- In the `send` function, we manually set `movie.id = movieId` because the form doesn't have an ID field.
- After updating, we navigate back to the movie details page.

> **Important:** Notice the `[]` dependency array in `useEffect`. Without it, the effect runs on every render, causing an infinite loop of API calls — a common bug!

---

## 9. Delete Movie

### deleteMovie service method

Add to `MovieService`:

```tsx
public async deleteMovie(movieId: number): Promise<void> {
    await axios.delete(`${appConfig.moviesUrl}/${movieId}`);
}
```

### Delete handler

The delete handler is already in our MovieDetails component (from [Section 6](#6-movie-details-page)), but let's review the pattern:

```tsx
async function deleteMovie() {
    try {
        const sure = window.confirm("Are you sure you want to delete this movie?");
        if (!sure) return;
        await movieService.deleteMovie(movieId);
        alert("Movie deleted successfully!");
        navigate("/movies");
    } catch (err: any) {
        alert(err.message);
    }
}
```

**Why `window.confirm`?** It's the simplest way to prevent accidental deletions. The user must explicitly click "OK" before the delete happens. In a production app, you'd use a styled modal instead.

After successful deletion, we navigate back to the movies list since the current movie no longer exists.

---

## Complete MovieService Reference

Here's the final `MovieService` with all methods:

```tsx
import axios from "axios";
import { MovieModel } from "../Models/MovieModel";
import { appConfig } from "../Utils/AppConfig";

class MovieService {

    public async getAllMovies(): Promise<MovieModel[]> {
        const response = await axios.get<MovieModel[]>(appConfig.moviesUrl);
        const movies = response.data;
        return movies;
    }

    public async getOneMovie(movieId: number): Promise<MovieModel> {
        const response = await axios.get<MovieModel>(`${appConfig.moviesUrl}/${movieId}`);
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

        await axios.post(appConfig.moviesUrl, formData);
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

        await axios.put(`${appConfig.moviesUrl}/${movie.id}`, formData);
    }

    public async deleteMovie(movieId: number): Promise<void> {
        await axios.delete(`${appConfig.moviesUrl}/${movieId}`);
    }
}

export const movieService = new MovieService();
```

<br/><br/>

---
---

<br/>

# Part 2: Adding Redux State Management

> Everything above works with local `useState` in each component. The problem: if you add a movie in AddMovie, the Movies page won't know about it until you refresh. Redux solves this by giving the entire app a single shared state.

---

## 10. Redux Setup

### Install dependencies

```bash
npm i @reduxjs/toolkit react-redux @types/react-redux
```

Create a `Redux/` folder inside `src/` with two files: `Store.ts` and `MovieSlice.ts`.

### Store.ts — the global state container

Think of the store as a single JavaScript object that holds all your app's data. Right now it looks like: `{ movies: [] }`.

```tsx
import { configureStore } from "@reduxjs/toolkit";
import { MovieModel } from "../Models/MovieModel";
import { moviesReducer } from "./MovieSlice";

// AppState describes the shape of our global state.
// It exists only for TypeScript — so you get autocomplete and error checking.
export type AppState = {
    movies: MovieModel[];
};

export const store = configureStore<AppState>({
    reducer: {
        movies: moviesReducer.reducer
    }
});
```

### MovieSlice.ts — actions and reducers

An **action** is a plain object describing what happened, like:
`{ type: "Movies/addMovie", payload: { id: 1, title: "Matrix", ... } }`

A **reducer** is a pure function that takes the current state + an action, and returns the new state.

`createSlice` bundles actions and reducers together so you don't have to write them separately.

```tsx
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MovieModel } from "../Models/MovieModel";

export function initMovies(currentState: MovieModel[], action: PayloadAction<MovieModel[]>): MovieModel[] {
    return action.payload;
}

export function addMovie(currentState: MovieModel[], action: PayloadAction<MovieModel>): MovieModel[] {
    const newState = [...currentState]; // Never mutate currentState directly!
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

// movieActions creates action objects automatically
export const movieActions = moviesReducer.actions;
```

> **Why `[...currentState]` instead of `currentState.push()`?** Redux requires immutable updates. You must create a new array, modify it, and return it. Mutating the original state directly won't trigger re-renders.

---

## 11. Wrap the App with Provider

In `main.tsx`, wrap your app with `<Provider>` so all components can access the store. We also pre-fetch movies on startup:

```tsx
import { createRoot } from "react-dom/client";
import "./index.css";
import { Layout } from "./Components/LayoutArea/Layout/Layout";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Redux/Store";
import { movieService } from "./Services/MovieService";

// Pre-fetch all movies into the Redux store when the app starts:
movieService.getAllMovies();

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <BrowserRouter>
            <Layout />
        </BrowserRouter>
    </Provider>
);
```

---

## 12. Update MovieService to Use Redux

Every CRUD method now updates the Redux store after writing. For reads, `getAllMovies` uses a cache-first pattern.

```tsx
import axios from "axios";
import { MovieModel } from "../Models/MovieModel";
import { appConfig } from "../Utils/AppConfig";
import { store } from "../Redux/Store";
import { movieActions } from "../Redux/MovieSlice";

class MovieService {

    public async getAllMovies(): Promise<MovieModel[]> {
        // Cache-first: if movies already in store, return them
        if (store.getState().movies.length > 0) {
            return store.getState().movies;
        }

        const response = await axios.get<MovieModel[]>(appConfig.moviesUrl);
        const movies = response.data;

        // Save to global state
        const action = movieActions.initMovies(movies);
        store.dispatch(action);

        return movies;
    }

    public async getOneMovie(movieId: number): Promise<MovieModel> {
        const response = await axios.get<MovieModel>(`${appConfig.moviesUrl}/${movieId}`);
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

        const response = await axios.put(`${appConfig.moviesUrl}/${movie.id}`, formData);
        const dbMovie = response.data;

        const action = movieActions.updateMovie(dbMovie);
        store.dispatch(action);
    }

    public async deleteMovie(movieId: number): Promise<void> {
        await axios.delete(`${appConfig.moviesUrl}/${movieId}`);

        const action = movieActions.deleteMovie(movieId);
        store.dispatch(action);
    }
}

export const movieService = new MovieService();
```

---

## 13. Replace useState with useSelector in Components

The main change in each component: replace `const [movies, setMovies] = useState(...)` with `useSelector` that reads from the Redux store. The component will auto-rerender whenever the store data changes.

### Home.tsx

Since we pre-fetch movies in `main.tsx`, Home doesn't need `useEffect` at all — just read from the store:

```tsx
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";
import "./Home.css";

export function Home() {

    // BEFORE: const [movies, setMovies] = useState<MovieModel[]>([]);
    // NOW: movies come from the Redux store
    const movies = useSelector((state: AppState) => state.movies);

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
```

`useSelector` takes a function that receives the entire store and returns the piece you want. Here we want `state.movies`. Whenever that array changes in the store, this component re-renders automatically.

### Movies.tsx

```tsx
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppState } from "../../../Redux/Store";
import { movieService } from "../../../Services/MovieService";
import { MovieCard } from "../../MoviesArea/MovieCard/MovieCard";
import "./Movies.css";

export function Movies() {

    const navigate = useNavigate();

    // BEFORE: const [movies, setMovies] = useState<MovieModel[]>([]);
    const movies = useSelector((state: AppState) => state.movies);

    const [filteredMovies, setFilteredMovies] = useState<MovieModel[]>([]);
    const [searchText, setSearchText] = useState<string>("");
    const [selectedGenre, setSelectedGenre] = useState<string>("");
    const [genres, setGenres] = useState<string[]>([]);

    useEffect(() => {
        movieService.getAllMovies()
            .then(movies => {
                // No more setMovies() — Redux handles it
                setFilteredMovies(movies);

                const uniqueGenres: string[] = [];
                movies.forEach(m => {
                    if (!uniqueGenres.includes(m.genre)) {
                        uniqueGenres.push(m.genre);
                    }
                });
                setGenres(uniqueGenres);
            })
            .catch(err => console.log(err));
    }, []);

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

    return (
        <div className="Movies">
            <div className="filter-bar">
                <button onClick={() => navigate("/movies/add")}>+</button>
                <input type="text" placeholder="Search..." onChange={e => setSearchText(e.target.value)} />
                <select onChange={e => setSelectedGenre(e.target.value)}>
                    <option value="">All Genres</option>
                    {genres.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                <button onClick={handleFilter}>Filter</button>
            </div>
            <div className="movies-container">
                {filteredMovies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>
        </div>
    );
}
```

### MovieDetails.tsx — selecting a single movie from the store

We use `useSelector` to find the movie by ID in the store. The `useEffect` still calls `getOneMovie` (useful if navigating directly to this URL):

```tsx
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";
import { movieService } from "../../../Services/MovieService";
import "./MovieDetails.css";

export function MovieDetails() {

    const params = useParams();
    const movieId = +params.movieId;
    const navigate = useNavigate();

    // BEFORE: const [movie, setMovie] = useState<MovieModel>();
    // NOW: find the movie in the Redux store
    const movie = useSelector((state: AppState) => state.movies.find(m => m.id === movieId));

    useEffect(() => {
        movieService.getOneMovie(movieId)
            .catch(err => console.log(err));
    }, []);

    function goToUpdate() {
        navigate(`/movies/update/${movieId}`);
    }

    async function deleteMovie() {
        try {
            const sure = window.confirm("Are you sure you want to delete this movie?");
            if (!sure) return;
            await movieService.deleteMovie(movieId);
            alert("Movie deleted successfully!");
            navigate("/movies");
        } catch (err) {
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
```

### UpdateMovie.tsx — image preview from store

`useSelector` gives us the movie for the image preview. The `useEffect` still calls `getOneMovie` to populate the form fields via `.then()`:

```tsx
import { useForm } from "react-hook-form";
import { MovieModel } from "../../../Models/MovieModel";
import { useEffect } from "react";
import { movieService } from "../../../Services/MovieService";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";
import "./UpdateMovie.css";

export function UpdateMovie() {

    const { register, handleSubmit, setValue } = useForm<MovieModel>();
    const navigate = useNavigate();
    const params = useParams();
    const movieId = +params.movieId;

    // BEFORE: const [movieImg, setMovieImg] = useState<string>();
    // NOW: get movie from the store (used for image preview)
    const movie = useSelector((state: AppState) => state.movies.find(m => m.id === movieId));

    useEffect(() => {
        movieService.getOneMovie(movieId)
            .then(movie => {
                setValue("title", movie.title);
                setValue("year", movie.year);
                setValue("genre", movie.genre);
                setValue("director", movie.director);
                setValue("description", movie.description);
                setValue("rating", movie.rating);
            });
    }, []);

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

                <label>Description</label>
                <textarea {...register("description")}></textarea>

                <label>Rating</label>
                <input type="number" {...register("rating")} />

                <label>Image</label>
                {movie?.imageUrl && <img src={movie.imageUrl} alt={movie.title} className="preview" />}
                <input type="file" accept="image/*" {...register("image")} />

                <button type="submit">Update Movie</button>
            </form>
        </div>
    );
}
```

---

## Redux Migration Summary

| File | What changed |
|------|-------------|
| `main.tsx` | Added `<Provider>` wrapper + pre-fetch movies on startup |
| `MovieService.ts` | Every CRUD method now dispatches to the Redux store after writes; `getAllMovies` uses cache-first pattern |
| `Home.tsx` | `useState` + `useEffect` replaced with just `useSelector` (movies pre-fetched in main) |
| `Movies.tsx` | `useState` for movies replaced with `useSelector`, removed `setMovies()` |
| `MovieDetails.tsx` | `useState` replaced with `useSelector`; `useEffect` still calls `getOneMovie` |
| `UpdateMovie.tsx` | `useSelector` for image preview; `useEffect` still calls `getOneMovie` to populate form |

<br/><br/>

---
---

<br/>

# Part 3: Adding Authentication (Register, Login, Logout)

> **Note:** We did not implement authentication in our class project. This section is provided as an extra example for you to try on your own. It shows how auth can be added on top of the React + Redux app we already built.

> **About the backends:** Two backend servers are included — `basic` (for Parts 1 & 2: React and Redux) and `auth` (for Part 3: authentication). Keep in mind that this lesson focuses on **React**, so the backend code is intentionally simplified and may not follow all production best practices. Its purpose is just to give you working API endpoints to connect to.

Right now, anyone can add, update, or delete movies. In a real app, you want to restrict these actions to logged-in users (or even just admins). In this section we add JWT-based authentication: the backend issues a token on login/register, the frontend stores it and attaches it to every request.

**What we'll build:**
- Register and Login pages with forms
- A `UserService` that talks to the auth endpoints and stores the JWT token
- An Axios interceptor that automatically attaches the token to every outgoing request
- A `UserSlice` in Redux so the entire app knows who is logged in
- A `UserMenu` component that shows Login/Register links for guests and a Logout button for authenticated users
- Role-based UI: only admins can see the Add/Update/Delete buttons

---

## 14. Auth Endpoints in AppConfig

First, tell the app where the auth endpoints live. Add `registerUrl` and `loginUrl` to your existing `AppConfig`:

```tsx
class AppConfig {
    public readonly baseUrl = import.meta.env.VITE_APP_BASE_URL;
    public readonly moviesUrl = this.baseUrl + "/movies";

    public readonly registerUrl = this.baseUrl + "/api/register";
    public readonly loginUrl = this.baseUrl + "/api/login";
}

export const appConfig = new AppConfig();
```

These follow the same pattern as `moviesUrl` — just different paths on the same backend.

---

## 15. Axios Interceptor — Auto-Attach the Token

### The problem

After login, every API request needs an `Authorization: Bearer <token>` header. Adding it manually to every `axios.get()` / `axios.post()` call would be repetitive and error-prone.

### The solution: Axios interceptors

An **interceptor** is a function that runs automatically before every HTTP request (or after every response). We'll use a **request interceptor** to inject the token header.

Create `src/Utils/Interceptor.ts`:

```tsx
import axios from "axios";

class Interceptor {
    public registerInterceptor(): void {
        axios.interceptors.request.use(request => {
            // Read the token from localStorage
            const token = localStorage.getItem("token");

            // If a token exists, attach it to the Authorization header
            if (token) {
                request.headers.Authorization = "Bearer " + token;
            }

            // Return the modified request (required by Axios)
            return request;
        });
    }
}

export const interceptor = new Interceptor();
```

**How it works:**
- `axios.interceptors.request.use(fn)` registers a function that runs before every Axios request.
- Inside, we check `localStorage` for a saved token. If one exists, we set the `Authorization` header to `"Bearer <token>"`.
- This means you never have to manually add auth headers — every request gets them automatically.

---

## 16. Register the Interceptor in main.tsx

Update `main.tsx` to register the interceptor **before** any API calls happen:

```tsx
import { createRoot } from "react-dom/client";
import "./index.css";
import { Layout } from "./Components/LayoutArea/Layout/Layout";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Redux/Store";
import { movieService } from "./Services/MovieService";
import { interceptor } from "./Utils/Interceptor";

// 1. Register the interceptor FIRST — so the token is attached to all requests
// 2. Then pre-fetch movies
(async () => {
    try {
        interceptor.registerInterceptor();
        await movieService.getAllMovies();
    } catch (err: any) {
        console.log(err.message);
    }
})();

createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
        <BrowserRouter>
            <Layout />
        </BrowserRouter>
    </Provider>
);
```

**What changed from Part 2:**
- We import and call `interceptor.registerInterceptor()` before fetching movies.
- The pre-fetch is now wrapped in a `try/catch` inside an async IIFE (Immediately Invoked Function Expression), because if the backend requires auth for the movies endpoint, it might throw an error when no token exists yet.

---

## 17. Auth Models

Create two new model files for auth-related data.

### CredentialsModel.ts

This represents the data needed for login — just email and password:

```tsx
export class CredentialsModel {
    public email: string;
    public password: string;
}
```

### UserModel.ts

This represents a full user (used for registration and for storing the logged-in user's info):

```tsx
export class UserModel {
    public id: number;
    public firstName: string;
    public lastName: string;
    public email: string;
    public password: string;
    public roleId: number;
}
```

> `roleId` is used for role-based access. For example: `1` = Admin, `2` = Regular User. The backend determines the role; the frontend just reads it to decide what to show/hide.

---

## 18. UserSlice — Redux State for Auth

Create `src/Redux/UserSlice.ts`. This slice manages the currently logged-in user in the global store:

```tsx
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserModel } from "../Models/UserModel";

// Set the user when logging in or registering
export function initUser(currentState: UserModel, action: PayloadAction<UserModel>): UserModel {
    return action.payload;
}

// Clear the user on logout
export function logoutUser(currentState: UserModel, action: PayloadAction) {
    return null;
}

export const userSlice = createSlice({
    name: "User",
    initialState: null as UserModel,
    reducers: { initUser, logoutUser }
});

export const userActions = userSlice.actions;
```

**Key points:**
- `initialState` is `null` — no one is logged in when the app starts.
- `initUser` replaces the entire state with the user object (called after login or register).
- `logoutUser` sets the state back to `null`.

### Update Store.ts

Add the user slice to the store:

```tsx
import { configureStore } from "@reduxjs/toolkit";
import { MovieModel } from "../Models/MovieModel";
import { UserModel } from "../Models/UserModel";
import { moviesReducer } from "./MovieSlice";
import { userSlice } from "./UserSlice";

export type AppState = {
    movies: MovieModel[];
    user: UserModel;
};

export const store = configureStore<AppState>({
    reducer: {
        movies: moviesReducer.reducer,
        user: userSlice.reducer
    }
});
```

Now the global state shape is `{ movies: [...], user: null | UserModel }`.

---

## 19. UserService — Register, Login, Logout

### Install jwt-decode

We need to extract user info from the JWT token the backend sends us:

```bash
npm i jwt-decode
```

Create `src/Services/UserService.ts`:

```tsx
import axios from "axios";
import { UserModel } from "../Models/UserModel";
import { appConfig } from "../Utils/AppConfig";
import { CredentialsModel } from "../Models/CredentialsModel";
import { jwtDecode } from "jwt-decode";
import { store } from "../Redux/Store";
import { userActions } from "../Redux/UserSlice";

class UserService {

    public constructor() {
        // On app startup, check if a token already exists
        const token = localStorage.getItem("token");
        if (!token) return;

        // If token exists, extract the user and put them in Redux
        this.initUser(token);
    }

    // Register a new user
    public async register(user: UserModel): Promise<void> {
        const response = await axios.post<string>(appConfig.registerUrl, user);
        const token = response.data;

        // Extract user from token and save to Redux
        this.initUser(token);

        // Save token to localStorage
        localStorage.setItem("token", token);
    }

    // Login with existing credentials
    public async login(credentials: CredentialsModel): Promise<void> {
        const response = await axios.post<string>(appConfig.loginUrl, credentials);
        const token = response.data;

        // Extract user from token and save to Redux
        this.initUser(token);

        // Save token to localStorage
        localStorage.setItem("token", token);
    }

    // Logout
    public logout(): void {
        // Clear user from Redux store
        const action = userActions.logoutUser();
        store.dispatch(action);

        // Remove token from localStorage
        localStorage.removeItem("token");
    }

    // Helper: decode the JWT token and dispatch the user to Redux
    private initUser(token: string): void {
        // jwt-decode extracts the payload from a JWT without needing the secret
        const container = jwtDecode<{ user: UserModel }>(token);

        // Our backend stores user data inside a "user" property in the token payload
        const dbUser = container.user;

        // Dispatch to Redux so all components can access the user
        const action = userActions.initUser(dbUser);
        store.dispatch(action);
    }
}

export const userService = new UserService();
```

**How JWT tokens work here:**
1. User logs in → backend verifies credentials → backend creates a JWT containing the user data → sends it back.
2. Frontend saves the token in `localStorage` and decodes it with `jwt-decode` to get the user object.
3. The interceptor attaches the token to every future request so the backend knows who's making the request.
4. On page refresh, the constructor checks `localStorage` — if a token exists, it decodes it and restores the user to Redux.

---

## 20. Login & Register Components

### Login Component

Create `src/Components/UserArea/Login/Login.tsx`:

```tsx
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CredentialsModel } from "../../../Models/CredentialsModel";
import { userService } from "../../../Services/UserService";
import "./Login.css";

export function Login() {

    const navigate = useNavigate();
    const { register, handleSubmit } = useForm<CredentialsModel>();

    async function send(credentials: CredentialsModel) {
        try {
            await userService.login(credentials);
            navigate("/home");
        } catch (err: any) {
            console.log(err.message);
        }
    }

    return (
        <div className="Login">
            <form onSubmit={handleSubmit(send)}>
                <label>Email:</label>
                <input type="email" {...register("email")} />

                <label>Password:</label>
                <input type="password" {...register("password")} />

                <button>Login</button>
            </form>
        </div>
    );
}
```

### Register Component

Create `src/Components/UserArea/Register/Register.tsx`:

```tsx
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { UserModel } from "../../../Models/UserModel";
import { userService } from "../../../Services/UserService";
import "./Register.css";

export function Register() {

    const navigate = useNavigate();
    const { register, handleSubmit } = useForm<UserModel>();

    async function send(user: UserModel) {
        try {
            await userService.register(user);
            navigate("/home");
        } catch (err: any) {
            console.log(err.message);
        }
    }

    return (
        <div className="Register">
            <form onSubmit={handleSubmit(send)}>
                <label>First Name:</label>
                <input type="text" {...register("firstName")} />

                <label>Last Name:</label>
                <input type="text" {...register("lastName")} />

                <label>Email:</label>
                <input type="email" {...register("email")} />

                <label>Password:</label>
                <input type="password" {...register("password")} />

                <button>Register</button>
            </form>
        </div>
    );
}
```

Both components follow the exact same pattern as `AddMovie` — `useForm` handles the form state, `handleSubmit` validates and calls our `send` function, and on success we navigate to `/home`.

---

## 21. Add Auth Routes

In your `Routing` component, add routes for the new pages:

```tsx
<Route path="/register" element={<Register />} />
<Route path="/login" element={<Login />} />
```

---

## 22. UserMenu Component

Create `src/Components/LayoutArea/UserMenu/UserMenu.tsx`. This component shows different content based on whether a user is logged in:

```tsx
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { AppState } from "../../../Redux/Store";
import { UserModel } from "../../../Models/UserModel";
import { userService } from "../../../Services/UserService";
import "./UserMenu.css";

export function UserMenu() {

    // Read the current user from the Redux store
    const user = useSelector<AppState, UserModel>(state => state.user);

    function logout() {
        userService.logout();
    }

    return (
        <div className="UserMenu">
            {/* Guest: show Login and Register links */}
            {!user && (
                <div className="welcome-user">
                    <span>Hello Guest</span>
                    <NavLink to="/login">Login</NavLink>
                    <NavLink to="/register">Register</NavLink>
                </div>
            )}

            {/* Logged-in user: show name and Logout link */}
            {user && (
                <div className="welcome-user">
                    <span>Hello {user.firstName} {user.lastName}</span>
                    <NavLink to="/home" onClick={logout}>Logout</NavLink>
                </div>
            )}
        </div>
    );
}
```

Add `<UserMenu />` inside your `Navbar` component so it appears on every page.

**How it works:**
- `useSelector` reads `state.user` from the Redux store.
- If `user` not logged in, we show "Hello Guest" with Login/Register links.
- If `user` exists, we show their name and a Logout link.
- When Logout is clicked, `userService.logout()` clears Redux and `localStorage`. The `<NavLink to="/home">` handles the navigation back to the home page.

---

## 23. Role-Based Access — Hide Buttons from Non-Admins

Now that we have user info in Redux, we can show or hide UI elements based on the user's role.

### Movies.tsx — hide the "Add" button

Only admins (roleId === 1) should see the "+" button:

```tsx
export function Movies() {

    const navigate = useNavigate();
    const movies = useSelector((state: AppState) => state.movies);
    const user = useSelector<AppState, UserModel>(state => state.user);

    // ... (rest of the state and logic stays the same)

    return (
        <div className="Movies">
            {/* Only show Add button if user is an admin */}
            {user?.roleId === 1 && (
                <button className="add-btn" onClick={() => navigate("/movies/add")}>+</button>
            )}

            {/* ... rest of the JSX stays the same */}
        </div>
    );
}
```

### MovieDetails.tsx — hide Update/Delete buttons

```tsx
export function MovieDetails() {

    const navigate = useNavigate();
    const user = useSelector<AppState, UserModel>(state => state.user);

    // ... (params, movieId, movie selector stay the same)

    return (
        <div className="MovieDetails">
            {movie ? (
                <div className="details-card">
                    {/* ... poster and info sections stay the same ... */}

                    {/* Only show Update/Delete if user is an admin */}
                    {user?.roleId === 1 && (
                        <div className="actions">
                            <button className="btn btn-edit" onClick={goToUpdate}>Update</button>
                            <button className="btn btn-delete" onClick={deleteMovie}>Delete</button>
                        </div>
                    )}
                </div>
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
}
```

**The `?.` operator:** `user?.roleId` is optional chaining. If `user` is `null`, the expression short-circuits to `undefined` instead of throwing an error. Combined with `=== 1`, the whole condition is `false` when no user is logged in.

---

## 24. Route Protection — Redirect Unauthorized Users

Hiding buttons is a UI improvement, but a user could still navigate directly to `/movies/add` by typing the URL. We need to redirect them if they're not authorized.

### AddMovie.tsx — with authorization check

```tsx
import { useForm } from "react-hook-form";
import { MovieModel } from "../../../Models/MovieModel";
import { movieService } from "../../../Services/MovieService";
import { useNavigate, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";
import "./AddMovie.css";

export function AddMovie() {

    const { register, handleSubmit } = useForm<MovieModel>();
    const navigate = useNavigate();

    const user = useSelector((state: AppState) => state.user);


    async function send(movie: MovieModel) {
        try {
            movie.image = (movie.image as unknown as FileList)[0];
            await movieService.addMovie(movie);
            alert("Movie added successfully!");
            navigate("/movies");
        } catch (err: any) {
            console.log(err.message);
        }
    }


    // If the user is not an admin — redirect to home
    if (user?.roleId !== 1) return <Navigate to="/home" />;

    return (
        <div className="AddMovie">
            <form onSubmit={handleSubmit(send)}>
                <h2>Add New Movie</h2>
                <label>Title:</label>
                <input type="text" {...register("title")} />

                <label>Year:</label>
                <input type="number" {...register("year")} />

                <label>Genre:</label>
                <input type="text" {...register("genre")} />

                <label>Director:</label>
                <input type="text" {...register("director")} />

                <label>Description:</label>
                <textarea {...register("description")}></textarea>

                <label>Rating:</label>
                <input type="number" step="0.1" min="0" max="10" {...register("rating")} />

                <label>Image:</label>
                <input type="file" accept="image/*" {...register("image")} required />

                <button type="submit">Add Movie</button>
            </form>
        </div>
    );
}
```

**How the protection works:**
- We read the current user from Redux with `useSelector`.
- `if (user?.roleId !== 1) return <Navigate to="/home" />;` — if the user is not an admin, we return the `<Navigate>` component instead of the form. React Router sees this component and immediately redirects to `/home`.
- `<Navigate>` is a component from `react-router-dom` that performs navigation when it renders — no `useEffect` needed.

Apply the same pattern to `UpdateMovie.tsx` — add the `user` selector and the `<Navigate>` guard.

---

## Auth Summary

| File | What was added/changed |
|------|----------------------|
| `AppConfig.ts` | Added `registerUrl` and `loginUrl` |
| `Utils/Interceptor.ts` | **New** — Axios interceptor that auto-attaches JWT token to requests |
| `main.tsx` | Register interceptor before pre-fetching movies |
| `CredentialsModel.ts` | **New** — model for login (email + password) |
| `UserModel.ts` | **New** — model for full user data |
| `Redux/UserSlice.ts` | **New** — `initUser` and `logoutUser` reducers |
| `Redux/Store.ts` | Added `user` to `AppState` and `userSlice.reducer` |
| `Services/UserService.ts` | **New** — register, login, logout + JWT decode + Redux integration |
| `UserArea/Login.tsx` | **New** — login form |
| `UserArea/Register.tsx` | **New** — registration form |
| `LayoutArea/UserMenu.tsx` | **New** — shows Login/Register or user name + Logout |
| `Routing.tsx` | Added `/login` and `/register` routes |
| `Movies.tsx` | Add button only visible to admins |
| `MovieDetails.tsx` | Update/Delete buttons only visible to admins |
| `AddMovie.tsx` | Added authorization check — redirects non-admins |
| `UpdateMovie.tsx` | Same authorization check as AddMovie |
