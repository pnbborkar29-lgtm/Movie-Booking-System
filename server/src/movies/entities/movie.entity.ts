import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('movies')
export class Movie {

    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    title!: string;

    @Column()
    language!: string;

    @Column()
    genre!: string;

    @Column()
    duration!: number;

    @Column({ type: 'date'})
    releaseDate!: Date;

    @Column({ type: 'text', nullable: true})
    description!: string;

    @Column({ nullable: true})
    posterUrl!: string;

    @Column({ default: 'Active'})
    status!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}