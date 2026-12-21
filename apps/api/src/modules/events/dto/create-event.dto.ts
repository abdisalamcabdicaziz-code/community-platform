import { IsDateString, IsInt, IsMongoId, IsOptional, IsString, Max, Min } from "class-validator";

export class CreateEventDto {
  @IsMongoId() community!: string;
  @IsString() title!: string;
  @IsOptional() @IsString() description?: string;
  @IsString() venue!: string;
  @IsDateString() startsAt!: string;
  @IsDateString() endsAt!: string;
  @IsInt() @Min(1) @Max(5000) capacity!: number;
}
