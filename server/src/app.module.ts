import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MoviesModule } from './movies/movies.module';
import { TheatresModule } from './theatres/theatres.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true
  }),

  TypeOrmModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],

    useFactory: (configService: ConfigService) => ({
      type: 'postgres',

      host: configService.get<string>('DB_HOST'),
      port: configService.get<number>('DB_PORT'),
      username: configService.get<string>('DB_USERNAME'),
      password: configService.get<string>('DB_PASSWORD'),
      database: configService.get<string>('DB_NAME'),

      autoLoadEntities: true,
      synchronize: true,
    })
  }),

  MoviesModule,
  TheatresModule
  ],
})
export class AppModule {}
