import { IsOptional, IsString } from 'class-validator';

export class AiMessageDto {
    @IsString()
    message!: string;

    @IsOptional()
    @IsString()
    model?: string;
}