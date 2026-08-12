export class CreateMovieDto {
    title!: string;
    language!: string;
    genre!: string;
    duration!: number;
    releaseDate!: Date;
    description?: string;
    posterUrl?: string;
    status?: string;i
}