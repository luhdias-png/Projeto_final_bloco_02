import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";



@Entity({ name: 'tb_farmacia01'})
export class Categoria {

    @PrimaryGeneratedColumn()
    id!: number;


    @IsNotEmpty({message: "O nome nao pode ficar vazio!"})
    @Column()
    nome!: string;

    @IsNotEmpty()
    @Column()
    descricao!: string;


    @IsNotEmpty({message: "Voce precisa adicionar um valor no item"})
    @Column('decimal',{precision: 10, scale: 2})
    preco!: number;

    @IsNotEmpty({message: "prencha com valor: true se estiver ativo ou false se nao estiver."})
    @Column()
    ativo!: boolean;

    @IsNotEmpty({message: "Registre a quantidade em estoque"})
    @Column()
    quantidade!: number

    @IsNotEmpty({message: "Diga o nome do fabricante."})
    @Column()
    fabricante!: string

}