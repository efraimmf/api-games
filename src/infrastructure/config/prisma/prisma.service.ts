import { Injectable, type OnModuleDestroy } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";


@Injectable()
export class PrismaService implements OnModuleDestroy {
	readonly client: PrismaClient;

	constructor() {
		const connectionString = process.env.DATABASE_URL;
		if (!connectionString) {
			throw new Error("Configure DATABASE_URL para usar o Prisma.");
		}

		this.client = new PrismaClient({
			adapter: new PrismaPg({ connectionString }),
		});
	}

	onModuleDestroy(): Promise<void> {
		return this.client.$disconnect();
	}
}
