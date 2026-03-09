import { Injectable } from '@nestjs/common';
import { Categoria } from './models/categoria';
import { CreateCategoriaDto } from './dto/create-categoria.dto';

@Injectable()
export class CategoriasService {
    private categorias: Categoria[] = [];
    private idContador: number = 1;

    createCategoria(nuevaCategoria: CreateCategoriaDto): Categoria {
        // Crear categoria
        const categoria: Categoria = {
            id: this.idContador,
            nombre: nuevaCategoria.nombre,
            descripcion: nuevaCategoria.descripcion
        }

        //Agregar al final de un array
        this.categorias.push(categoria)

        this.idContador++;

        return categoria;
    }

    getAllCategorias(): Categoria[] {
        return this.categorias;
    }

    getCategoriaById(id: number): Categoria {
        // const found = array1.find((element) => element > 10); 
        return this.categorias.find((categoria) => categoria.id == id)!;
    }

    updateCategoria(id: number, categoria: CreateCategoriaDto): Categoria {
        const categoriaUpdate = this.getCategoriaById(id);
        if (categoriaUpdate) {
            categoriaUpdate.nombre = categoria.nombre;
            categoriaUpdate.descripcion = categoria.descripcion;
        }
        return categoriaUpdate;
    }

    deleteCategoria(id: number): void {
        this.categorias = this.categorias.filter((categoria) => categoria.id != id); 
    }
}
