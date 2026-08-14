import { Repository } from "typeorm";
import { Theatre } from "./entities/theatre.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Injectable } from "@nestjs/common";
import { CreateTheatreDto } from "./dto/create-theatre.dto";

@Injectable()
export class TheatresService {
    constructor (
        @InjectRepository(Theatre)
        private readonly theatreRepository: Repository<Theatre>
    ) {}

    async create(createTheatreDto: CreateTheatreDto) {
        const theatre = this.theatreRepository.create(createTheatreDto);
    
        return this.theatreRepository.save(theatre);
      } 

    async findAll() {
        return this.theatreRepository.find({
            order :{ createdAt:'DESC'},
        })
    }
}