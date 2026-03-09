import { Injectable } from '@nestjs/common';
import { Producto } from './models/producto';
import { ProductoDto } from './dto/productos.dto';

@Injectable()
export class ProductosService {
    private productos: Producto[] = [];
    private idContador: number = 1;

    createProducto(nuevoProducto: ProductoDto): Producto {
        // Crear producto
        const producto: Producto = {
            id: this.idContador,
            nombre: nuevoProducto.nombre,
            precio: nuevoProducto.precio,
            marca: nuevoProducto.marca
        }

        //Agregar al final de un array
        this.productos.push(producto)

        this.idContador++;

        return producto;
    }

    getAllProductos(): Producto[] {
        return this.productos;
    }

    getProductoById(id: number): Producto {
        // const found = array1.find((element) => element > 10); 
        return this.productos.find((producto) => producto.id == id)!;
    }

    updateProducto(id: number, producto: ProductoDto): Producto {
        const productoUpdate = this.getProductoById(id);
        if (productoUpdate) {
            productoUpdate.nombre = producto.nombre;
            productoUpdate.marca = producto.marca; 
            productoUpdate.precio = producto.precio; 
        }
        return productoUpdate;
    }

    deleteProducto(id: number): void {
        this.productos = this.productos.filter((producto) => producto.id != id); 
    }
}
