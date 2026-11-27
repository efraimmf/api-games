export const GAME_STORAGE = Symbol("GAME_STORAGE");

export interface GameDownloadLink {
	url: string;
	expiresIn: number;
}

export interface GameStorage {
	createDownloadLink(storageKey: string): Promise<GameDownloadLink | null>;
}
