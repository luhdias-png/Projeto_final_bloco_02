import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post, Put } from "@nestjs/common";
import { CategoriaService } from "../services/categoria.service";
import { Categoria } from "../entities/categoria.entity";
import { empty } from "rxjs";



@Controller('/categoria')
export class CategoriaController{
    constructor(private readonly categoriaService: CategoriaService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]>{
        return this.categoriaService.findAll();
    }

    @Get('/:id')
    findById(@Param('id', ParseIntPipe) id: number){
        return this.categoriaService.findById(id);
    }

    @Get('/nome/:nome')
    @HttpCode(HttpStatus.OK)
    findByNome(@Param('nome') nome: string){
        return this.categoriaService.findByNome(nome)
    }

    @Post('/cadastrar')
    create(@Body() categoria: Categoria): Promise<Categoria>{
        return this.categoriaService.create(categoria)
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() categoria: Categoria): Promise<Categoria>{
        return this.categoriaService.update(categoria);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id', ParseIntPipe)id: number){
       return this.categoriaService.delete(id)
    }

    @Get('/fabricante/:fabricante')
    @HttpCode(HttpStatus.OK)
    findByFab(@Param('fabricante') fabricante: string){
        return this.categoriaService.findByFab(fabricante)
    }

}