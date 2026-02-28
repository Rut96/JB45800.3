import { dal } from "../2-utils/dal";

class FavoriteService {

    public async getFavorites(userId: number): Promise<number[]> {
        const sql = "SELECT movieId FROM favorites WHERE userId = ?";
        const values = [userId];
        const rows = await dal.execute(sql, values) as { movieId: number }[];
        return rows.map(r => r.movieId);
    }

    public async addFavorite(userId: number, movieId: number): Promise<void> {
        const sql = "INSERT INTO favorites(userId, movieId) VALUES(?, ?)";
        const values = [userId, movieId];
        await dal.execute(sql, values);
    }

    public async removeFavorite(userId: number, movieId: number): Promise<void> {
        const sql = "DELETE FROM favorites WHERE userId = ? AND movieId = ?";
        const values = [userId, movieId];
        await dal.execute(sql, values);
    }

}

export const favoriteService = new FavoriteService();
