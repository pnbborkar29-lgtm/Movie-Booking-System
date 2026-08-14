import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Movie } from './entities/movie.entity';
import { Repository } from 'typeorm';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
    constructor(
        @InjectRepository(Movie)
        private readonly movieRepository: Repository<Movie>,
    ) { }

    async create(createMovieDto: CreateMovieDto) {
        const movie = this.movieRepository.create(createMovieDto);

        return this.movieRepository.save(movie)
    }

    async findAll() {
        return this.movieRepository.find({
            order: {
                createdAt: 'DESC',
            }
        })
    }

    async findOne(id: number) {
        return this.movieRepository.findOne({
            where: { id },
        })
    }

    async update(id: number, updateMovieDto: UpdateMovieDto){
        await this.movieRepository.update(id, updateMovieDto);

        return this.movieRepository.findOne({
            where: {id},
        })
    }

    async remove(id: number) {
        return this.movieRepository.delete(id);
    }
}
