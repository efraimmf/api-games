export const LIST_GAMES = Symbol("LIST_GAMES");

export interface ListGamesOutput {
	slug: string;
	name: string;
	version: string;
}

export interface ListGamesPort {
	list(): Promise<ListGamesOutput[]>;
}
