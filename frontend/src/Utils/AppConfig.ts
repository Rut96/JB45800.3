class AppConfig {
	public readonly baseUrl = import.meta.env.VITE_APP_BASE_URL; 
    public readonly moviesUrl = `${this.baseUrl}/api/movies`;
}

export const appConfig = new AppConfig();
