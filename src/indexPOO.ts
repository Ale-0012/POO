class POO {
    codigo: string;
    nombre: string;
    edad: number;
    laboratorio: number;
    parcial: number;

    constructor(_codigo:string,_nombre:string, _edad:number,
        _laboratorio:number, _parcial:number){
            this.codigo= _codigo;
            this.nombre= _nombre;
            this.edad= _edad;
            this.laboratorio=_laboratorio;
            this.parcial=_parcial;
}

public mostrarDatos(): void{
    console.log(`El estudiante: ${this.nombre}`)
    console.log(`Codigo ${this.codigo}`)
    console.log(`Tiene las siguientes notas:\nLaboratorio: ${this.laboratorio} \nParcial: ${this.parcial}`)
}
public mostrarNotas(): void{
    console.log(`Lab: ${this.laboratorio}  Parcial: ${this.parcial}`);
}
}


//objeto instancia a POO
let estudiante = new POO('u20241467', 'Valeria Hernandez',50,40,70);
estudiante.mostrarDatos();
