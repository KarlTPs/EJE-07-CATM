import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProductosService } from './productos.service';
import { Producto } from './models/producto';
import { ProductoDto } from './dto/productos.dto';

@Controller('productos')
export class ProductosController {
    constructor(private productoService: ProductosService) {
    
    }

    @Get()
    getAll(): Producto[] {
        return this.productoService.getAllProductos();
    }

    @Get(':id')
    getOne(@Param('id') id: number): Producto {
        return this.productoService.getProductoById(id);
    }

    @Post()
    create(@Body() nuevaProducto: ProductoDto): Producto {
        return this.productoService.createProducto(nuevaProducto);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() productoActualizada: ProductoDto): Producto {
        return this.productoService.updateProducto(id, productoActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id: number): void {
        this.productoService.deleteProducto(id);
    }
}
