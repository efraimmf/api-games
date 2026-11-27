export const GET_GAME_DOWNLOAD = Symbol("GET_GAME_DOWNLOAD");

export interface GetGameDownloadInput {
	slug: string;
}

export interface GetGameDownloadOutput {
	url: string;
	expiresIn: number;
}

export interface GetGameDownloadPort {
	getDownload(input: GetGameDownloadInput): Promise<GetGameDownloadOutput>;
}
