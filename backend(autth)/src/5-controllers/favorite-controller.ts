import express, { NextFunction, Request, Response } from "express";
import { favoriteService } from "../4-services/favorite-service";
import { StatusCode } from "../3-models/enums";
import { securityMiddleware } from "../6-middleware/security-middleware";
import { cyber } from "../2-utils/cyber";

class FavoriteController {

    public readonly router = express.Router();

    public constructor() {
        this.router.get("/favorites", securityMiddleware.validateToken, this.getFavorites);
        this.router.post("/favorites/:movieId", securityMiddleware.validateToken, this.addFavorite);
        this.router.delete("/favorites/:movieId", securityMiddleware.validateToken, this.removeFavorite);
    }

    private async getFavorites(req: Request, res: Response, next: NextFunction) {
        try {
            const token = req.headers.authorization?.substring(7);
            const userId = cyber.getUserId(token);
            const favorites = await favoriteService.getFavorites(userId);
            res.json(favorites);
        } catch (err: any) {
            next(err);
        }
    }

    private async addFavorite(req: Request, res: Response, next: NextFunction) {
        try {
            const token = req.headers.authorization?.substring(7);
            const userId = cyber.getUserId(token);
            const movieId = +req.params.movieId;
            await favoriteService.addFavorite(userId, movieId);
            res.status(StatusCode.Created).json();
        } catch (err: any) {
            next(err);
        }
    }

    private async removeFavorite(req: Request, res: Response, next: NextFunction) {
        try {
            const token = req.headers.authorization?.substring(7);
            const userId = cyber.getUserId(token);
            const movieId = +req.params.movieId;
            await favoriteService.removeFavorite(userId, movieId);
            res.status(StatusCode.NoContent).json();
        } catch (err: any) {
            next(err);
        }
    }

}

export const favoriteController = new FavoriteController();
