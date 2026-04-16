import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";



@Entity({ name: 'tb_farmacia01'})
export class Categoria {

    @PrimaryGeneratedColumn()
    id!: number;


    @IsNotEmpty()
    @Column()
    nome!: string;

    @IsNotEmpty()
    @Column()
    descricao!: string;


    @IsNotEmpty()
    @Column('decimal',{precision: 10, scale: 2})
    preco!: number;

    @IsNotEmpty()
    @Column()
    ativo!: boolean;

}