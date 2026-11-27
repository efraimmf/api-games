export const GAME_STORAGE_REPOSITORY = Symbol("GAME_STORAGE_REPOSITORY");

export interface GameDownloadLink {
	url: string;
	expiresIn: number;
}

export interface GameStorageRepository {
	createDownloadLink(storageKey: string): Promise<GameDownloadLink | null>;
}
