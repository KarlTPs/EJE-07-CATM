import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { Cliente } from './models/cliente';
import { ClienteDto } from './dto/clientes.dto';

@Controller('clientes')
export class ClientesController {
    constructor(private clienteService: ClientesService) {
    
    }

    @Get()
    getAll(): Cliente[] {
        return this.clienteService.getAllClientes();
    }

    @Get(':id')
    getOne(@Param('id') id: number): Cliente {
        return this.clienteService.getClienteById(id);
    }

    @Post()
    create(@Body() nuevaCliente: ClienteDto): Cliente {
        return this.clienteService.createCliente(nuevaCliente);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() clienteActualizada: ClienteDto): Cliente {
        return this.clienteService.updateCliente(id, clienteActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id: number): void {
        this.clienteService.deleteCliente(id);
    }

}
