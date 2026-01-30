"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class notas {
    constructor(_nombre, _L1, _L2, _L3, _P1, _P2, _P3) {
        this.L1 = _L1;
        this.L2 = _L2;
        this.L3 = _L3;
        this.P1 = _P1;
        this.P2 = _P2;
        this.P3 = _P3;
        this.nombre = _nombre;
    }
    operacion() {
        let prom1 = ((this.L1 * 0.60) + (this.P1 * 0.40)) / 3;
        let prom2 = ((this.L2 * 0.60) + (this.P2 * 0.40)) / 3;
        let prom3 = ((this.L3 * 0.60) + (this.P3)) / 3;
        let result = (prom1 + prom2 + prom3);
        console.log(`Estudiante: ${this.nombre}\n Nota final:${result}`);
    }
}
let estudiante1 = new notas('Valeria', 8, 9, 7, 9, 9, 10);
estudiante1.operacion();
//# sourceMappingURL=indexRedes.js.map