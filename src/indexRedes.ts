class notas{
    nombre: string;
    L1: number;
    L2: number;
    L3:number;
    P1: number;
    P2: number;
    P3: number;

    constructor(_nombre:string,_L1:number,_L2:number,_L3:number,
        _P1:number,_P2:number,_P3:number){
            this.L1=_L1;
            this.L2=_L2;
            this.L3=_L3;
            this.P1=_P1;
            this.P2=_P2;
            this.P3=_P3;
            this.nombre=_nombre
        }

public operacion(): void{
    let prom1 = ((this.L1*0.60)+(this.P1*0.40)) / 3
    let prom2 = ((this.L2*0.60)+(this.P2*0.40)) / 3
    let prom3 = ((this.L3*0.60)+(this.P3)) / 3
    let result = (prom1 + prom2 + prom3)

    console.log(`Estudiante: ${this.nombre}\n Nota final:${result}`)
}
}

let estudiante1 = new notas('Rosaura',8,9,7,9,9,10);
estudiante1.operacion();