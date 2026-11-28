import {
	GetObjectCommand,
	HeadObjectCommand,
	S3Client,
	S3ServiceException,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import type {
	GameDownloadLink,
	GameStorageRepository,
} from "../../../application/ports/out/game-storage.repository";

const DOWNLOAD_URL_EXPIRATION_SECONDS = 300;

export class S3GameStorageRepository implements GameStorageRepository {
	private readonly client: S3Client;
	private readonly bucket: string;

	constructor() {
		const accessKeyId = process.env.RUSTFS_ACCESS_KEY;
		const secretAccessKey = process.env.RUSTFS_SECRET_KEY;
		if (!accessKeyId || !secretAccessKey) {
			throw new Error(
				"Configure RUSTFS_ACCESS_KEY e RUSTFS_SECRET_KEY no .env.",
			);
		}

		this.client = new S3Client({
			endpoint: process.env.S3_ENDPOINT,
			region: process.env.S3_REGION,
			forcePathStyle: true,
			credentials: { accessKeyId, secretAccessKey },
		});
		this.bucket = process.env.S3_BUCKET ?? "games";
	}

	async createDownloadLink(
		storageKey: string,
	): Promise<GameDownloadLink | null> {
		const object = { Bucket: this.bucket, Key: storageKey };
		try {
			await this.client.send(new HeadObjectCommand(object));
			const url = await getSignedUrl(
				this.client,
				new GetObjectCommand({
					...object,
					ResponseContentDisposition: "attachment",
				}),
				{ expiresIn: DOWNLOAD_URL_EXPIRATION_SECONDS },
			);
			return { url, expiresIn: DOWNLOAD_URL_EXPIRATION_SECONDS };
		} catch (error) {
			if (
				error instanceof S3ServiceException &&
				error.$metadata.httpStatusCode === 404
			) {
				return null;
			}
			throw error;
		}
	}
}
