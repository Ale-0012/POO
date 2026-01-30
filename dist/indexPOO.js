"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class POO {
    constructor(_codigo, _nombre, _edad, _laboratorio, _parcial) {
        this.codigo = _codigo;
        this.nombre = _nombre;
        this.edad = _edad;
        this.laboratorio = _laboratorio;
        this.parcial = _parcial;
    }
    mostrarDatos() {
        console.log(`El estudiante: ${this.nombre}`);
        console.log(`Codigo ${this.codigo}`);
        console.log(`Tiene las siguientes notas:\nLaboratorio: ${this.laboratorio} \nParcial: ${this.parcial}`);
    }
    mostrarNotas() {
        console.log(`Lab: ${this.laboratorio}  Parcial: ${this.parcial}`);
    }
}
//objeto instancia a POO
let estudiante = new POO('u20241467', 'Valeria Hernandez', 50, 40, 70);
estudiante.mostrarDatos();
//# sourceMappingURL=indexPOO.js.map