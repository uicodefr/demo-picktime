import { Type } from 'class-transformer';
import {
    ArrayMaxSize,
    ArrayNotEmpty,
    IsDateString,
    IsEmail,
    IsOptional,
    Length,
    Matches,
    MaxLength,
    ValidateNested,
} from 'class-validator';

export class PollEventSaveDto {
    @Length(1, 100)
    title: string;

    @IsOptional()
    @MaxLength(1000)
    description: string | null;

    @IsEmail()
    @MaxLength(100)
    creatorEmail: string;

    @IsOptional()
    @MaxLength(100)
    creatorName: string | null;

    @ArrayNotEmpty()
    @ArrayMaxSize(60)
    @ValidateNested({ each: true })
    @Type(() => PollDateCreationDto)
    pollDates: PollDateCreationDto[];
}

export class PollDateCreationDto {
    @IsOptional()
    id: number | null;

    @IsDateString({ strict: true })
    @Matches(/^\d{4}-\d{2}-\d{2}$/, {
        message: 'The date should be in the format YYYY-MM-DD (ex: 2025-12-31)',
    })
    date: string;

    @IsOptional()
    @MaxLength(30)
    period: string | null;
}

export class PollEventCreatedDto {
    key: string;
    title: string;
}
