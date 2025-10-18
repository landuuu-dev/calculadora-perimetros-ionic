import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Circulo } from '../../modelo/figura-geometrica';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule]

})

export class CirculoComponent {
  radio: number = 0;
  resultado: string = '';
  mostrarResultado: boolean = false;

  calcularPerimetro() {
    const circulo = new Circulo(this.radio);
    this.resultado = circulo.mostrarResultado();
    this.mostrarResultado = true;
  }
}
