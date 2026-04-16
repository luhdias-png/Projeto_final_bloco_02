import { HttpException, HttpStatus, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Categoria } from "../entities/categoria.entity";
import { ILike, Repository } from "typeorm";



@Injectable()
    export class CategoriaService {
        constructor(
            @InjectRepository(Categoria)
            private categoriaRepository: Repository<Categoria>,
        ) {}


        async create(categoria: Categoria): Promise<Categoria>{
            return await this.categoriaRepository.save(categoria);
        }

        async findAll(): Promise<Categoria[]> {
            return await this.categoriaRepository.find();
        }

        async findById(id: number): Promise<Categoria>{
            const categoriaId = await this.categoriaRepository.findOneBy({ id });

            if(!categoriaId)
                throw new NotFoundException(`O Id: ${id} da categoria nao foi encontrado`);

            return categoriaId;
        }   

        async findByNome(nome:string): Promise<Categoria[]>{
            return await this.categoriaRepository.find({ where:{nome: ILike(`%${nome}%`) } });
        }

        async update(categoria: Categoria): Promise<Categoria> {
            await this.findById(categoria.id)

            return await this.categoriaRepository.save(categoria)
        }

        async delete(id: number): Promise<{message:string}>{
            const categoria = await this.findById(id)

            await this.categoriaRepository.delete(id);

            return {message: `O Id:${id} e do ${categoria.nome} foi deletado`}
        }

        //=================================Novas funcoes====================================

        async findByFab(fabricante:string): Promise<Categoria[]>{
            if(!fabricante){
                throw new HttpException("Fabricante nao cadastrado", HttpStatus.BAD_REQUEST)
            }

            return await this.categoriaRepository.find({ where:{fabricante: ILike(`%${fabricante}%`) } });
        }
    

    }



