// Clase abstracta FiguraGeometrica
export abstract class FiguraGeometrica {
  abstract calcularPerimetro(): number;
  
  mostrarResultado(): string {
    return `El perímetro es: ${this.calcularPerimetro()}`;
  }
}

// Clase Circulo
export class Circulo extends FiguraGeometrica {
  private radio: number;

  constructor(radio: number) {
    super();
    this.radio = radio;
  }

  calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }

  getRadio(): number {
    return this.radio;
  }

  setRadio(radio: number): void {
    this.radio = radio;
  }
}

// Clase TrianguloEscaleno
export class TrianguloEscaleno extends FiguraGeometrica {
  private ladoA: number;
  private ladoB: number;
  private ladoC: number;

  constructor(ladoA: number, ladoB: number, ladoC: number) {
    super();
    this.ladoA = ladoA;
    this.ladoB = ladoB;
    this.ladoC = ladoC;
  }

  calcularPerimetro(): number {
    return this.ladoA + this.ladoB + this.ladoC;
  }

  // Getters y setters
  getLadoA(): number { return this.ladoA; }
  getLadoB(): number { return this.ladoB; }
  getLadoC(): number { return this.ladoC; }

  setLadoA(ladoA: number): void { this.ladoA = ladoA; }
  setLadoB(ladoB: number): void { this.ladoB = ladoB; }
  setLadoC(ladoC: number): void { this.ladoC = ladoC; }
}