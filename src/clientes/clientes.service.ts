import { Injectable } from '@nestjs/common';
import { Cliente } from './models/cliente';
import { ClienteDto } from './dto/clientes.dto';

@Injectable()
export class ClientesService {
    private clientes: Cliente[] = [];
    private idContador: number = 1;

    createCliente(nuevoCliente: ClienteDto): Cliente {
        // Crear cliente
        const cliente: Cliente = {
            id: this.idContador,
            curp: nuevoCliente.curp, 
            intereses: nuevoCliente.intereses,
            nacimiento: nuevoCliente.nacimiento
        }

        //Agregar al final de un array
        this.clientes.push(cliente)

        this.idContador++;

        return cliente;
    }

    getAllClientes(): Cliente[] {
        return this.clientes;
    }

    getClienteById(id: number): Cliente {
        // const found = array1.find((element) => element > 10); 
        return this.clientes.find((cliente) => cliente.id == id)!;
    }

    updateCliente(id: number, cliente: ClienteDto): Cliente {
        const clienteUpdate = this.getClienteById(id);
        if (clienteUpdate) {
            clienteUpdate.curp = cliente.curp;
            clienteUpdate.intereses = cliente.intereses; 
            clienteUpdate.nacimiento = cliente.nacimiento; 
        }
        return clienteUpdate;
    }

    deleteCliente(id: number): void {
        this.clientes = this.clientes.filter((cliente) => cliente.id != id); 
    }

}
