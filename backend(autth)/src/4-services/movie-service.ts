import { OkPacketParams } from "mysql2";
import { fileSaver } from "uploaded-file-saver";
import { dal } from "../2-utils/dal";
import { NotFoundError } from "../3-models/error-models";
import { MovieModel } from "../3-models/movie-model";
import { appConfig } from "../2-utils/app-config";

class MovieService {

    public async getAllMovies(): Promise<MovieModel[]> {
        const sql = `select id, title, year, genre, director, rating, description, concat('${appConfig.imagesWebPath}', imageName) as imageUrl from movies`;
        const movies = await dal.execute(sql) as MovieModel[];
        return movies;
    }

    public async getOneMovie(id: number): Promise<MovieModel> {
        const sql = `select id, title, year, genre, director, rating, description, concat('${appConfig.imagesWebPath}', imageName) as imageUrl from movies where id = ?`;
        const values = [id];
        const movies = await dal.execute(sql, values) as MovieModel[];
        const movie = movies[0];
        if (!movie) throw new NotFoundError(`id ${id} not found.`);
        return movie;
    }

    public async addMovie(movie: MovieModel): Promise<MovieModel> {

        movie.validateInsert();

        // Save image to disk and get the saved image name:
        const imageName = movie.image ? await fileSaver.add(movie.image) : null;

        const sql = `insert into movies(title, year, genre, director, rating, description, imageName) values(?, ?, ?, ?, ?, ?, ?)`;
        const values = [movie.title, movie.year, movie.genre, movie.director, movie.rating, movie.description, imageName];

        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        const dbMovie = await this.getOneMovie(successParams.insertId);
        return dbMovie;
    }

    public async updateMovie(movie: MovieModel): Promise<MovieModel> {

        movie.validateUpdate();

        // Update image:
        const oldImageName = await this.getImageName(movie.id);
        const newImageName = movie.image ? await fileSaver.update(oldImageName, movie.image) : oldImageName;

        const sql = `update movies set title = ?, year = ?, genre = ?, director = ?, rating = ?, description = ?, imageName = ? where id = ?`;
        const values = [movie.title, movie.year, movie.genre, movie.director, movie.rating, movie.description, newImageName, movie.id];

        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        // If movie not exist:
        if (successParams.affectedRows === 0) throw new NotFoundError(`id ${movie.id} not found.`);
        const dbMovie = await this.getOneMovie(movie.id);
        return dbMovie;
    }

    public async deleteMovie(id: number): Promise<void> {

        // Get image name from db:
        const oldImageName = await this.getImageName(id);

        const sql = "delete from movies where id = ?";
        const values = [id];

        const successParams: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;
        // If movie not exist:
        if (successParams.affectedRows === 0) throw new NotFoundError(`id ${id} not found.`);
        await fileSaver.delete(oldImageName);
    }

    /**
     * Get image name from database.
     * @param id The movie id of the desired image.
     * @returns The image name of the given movie id.
     */
    private async getImageName(id: number): Promise<string> {

        const sql = "select imageName from movies where id = ?";
        const values = [id];

        const movies = await dal.execute(sql, values) as MovieModel[];
        const movie = movies[0];
        if (!movie) return null;

        return movie.image as unknown as string; // Type casting to string, because image is of type UploadedFile in MovieModel, but here we need the image name which is a string.
    }

}

export const movieService = new MovieService();
