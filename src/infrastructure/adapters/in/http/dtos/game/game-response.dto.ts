import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class GameResponseDto {
	@IsString()
	@ApiProperty({ example: "arrastar-formas" })
	slug: string;

	@IsString()
	@ApiProperty({ example: "Arrastar Formas" })
	name: string;

	@IsString()
	@ApiProperty({ example: "1.0.0" })
	version: string;

	constructor (
		slug: string,
		name: string,
		version: string
	){
		this.slug = slug;
		this.name = name;
		this.version = version;
	}
}
