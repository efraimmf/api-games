export const GET_GAME_DETAILS = Symbol("GET_GAME_DETAILS");

export interface GetGameDetailsInput {
	slug: string;
}

export interface GetGameDetailsOutput {
	slug: string;
	name: string;
	version: string;
}

export interface GetGameDetailsPort {
	getDetails(input: GetGameDetailsInput): Promise<GetGameDetailsOutput>;
}
