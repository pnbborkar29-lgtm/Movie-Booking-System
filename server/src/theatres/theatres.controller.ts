import { Body, Controller, Get, Post } from "@nestjs/common";
import { TheatresService } from "./theatres.service";
import { CreateTheatreDto } from "./dto/create-theatre.dto";

@Controller('theatres')
export class TheatresController {
    constructor(private readonly theatresService: TheatresService){}

    @Post()
    create(@Body() createTheatreDto: CreateTheatreDto){
        return this.theatresService.create(createTheatreDto);
    }

    @Get()
    findAll(){
        return this.theatresService.findAll();
    }
}