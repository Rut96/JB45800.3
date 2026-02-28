import Joi from "joi";
import { UploadedFile } from "express-fileupload";
import { BadRequestError } from "./error-models";

export class MovieModel {

    public id: number;
    public title: string;
    public year: number;
    public genre: string;
    public director: string;
    public rating: number;
    public description: string;
    public image: UploadedFile;
    public imageUrl: string;

    public constructor(movie: MovieModel) { // Copy Constructor
        this.id = movie.id;
        this.title = movie.title?.trim();
        this.year = movie.year;
        this.genre = movie.genre?.trim();
        this.director = movie.director?.trim();
        this.rating = movie.rating;
        this.description = movie.description?.trim();
        this.image = movie.image;
        this.imageUrl = movie.imageUrl;
    }

    // Validation schema for insert:
    private static insertValidationSchema = Joi.object({
        id: Joi.number().forbidden(),
        title: Joi.string().required().min(2).max(255),
        year: Joi.number().required().integer().min(1888).max(2030),
        genre: Joi.string().required().min(2).max(100),
        director: Joi.string().required().min(2).max(255),
        rating: Joi.number().required().min(0).max(10).precision(1),
        description: Joi.string().optional().max(5000),
        image: Joi.object().optional(),
        imageUrl: Joi.string().optional().max(500)
    });

    // Validate insert:
    public validateInsert(): void {
        const result = MovieModel.insertValidationSchema.validate(this);
        if (result.error) throw new BadRequestError(result.error.message);
    }

    // Validation schema for update:
    private static updateValidationSchema = Joi.object({
        id: Joi.number().required().integer().positive(),
        title: Joi.string().required().min(2).max(255),
        year: Joi.number().required().integer().min(1888).max(2030),
        genre: Joi.string().required().min(2).max(100),
        director: Joi.string().required().min(2).max(255),
        rating: Joi.number().required().min(0).max(10).precision(1),
        description: Joi.string().optional().max(5000),
        image: Joi.object().optional(),
        imageUrl: Joi.string().optional().max(500)
    });

    // Validate update:
    public validateUpdate(): void {
        const result = MovieModel.updateValidationSchema.validate(this);
        if (result.error) throw new BadRequestError(result.error.message);
    }

}
