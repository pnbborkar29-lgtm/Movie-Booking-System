import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity('theatres')
export class Theatre {

    @PrimaryGeneratedColumn()
    id!:number;

    @Column()
    name!: string;

    @Column()
    address!: string;

    @Column()
    city!: string;

    @Column()
    state!: string;

    @Column()
    pincode!: string;

    @Column()
    totalScreens!: string;

    @Column({ default:'Active'})
    status!: string;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}