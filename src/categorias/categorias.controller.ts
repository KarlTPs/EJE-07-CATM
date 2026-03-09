import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateCategoriaDto } from './dto/create-categoria.dto';
import { Categoria } from './models/categoria';
import { CategoriasService } from './categorias.service';

@Controller('categorias')
export class CategoriasController {
    constructor(private categoriaService: CategoriasService) {

    }

    @Get()
    getAll(): Categoria[] {
        return this.categoriaService.getAllCategorias();
    }

    @Get(':id')
    getOne(@Param('id') id: number): Categoria {
        return this.categoriaService.getCategoriaById(id);
    }

    @Post()
    create(@Body() nuevaCategoria: CreateCategoriaDto): Categoria {
        return this.categoriaService.createCategoria(nuevaCategoria);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() categoriaActualizada: CreateCategoriaDto): Categoria {
        return this.categoriaService.updateCategoria(id, categoriaActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id: number): void {
        this.categoriaService.deleteCategoria(id);
    }
}
