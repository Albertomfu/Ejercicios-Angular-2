import { Component } from '@angular/core';
import { TarjetaComponent } from '../tarjeta/tarjeta.component';

@Component({
  selector: 'app-tarjeta-padre',
  imports: [TarjetaComponent],
  templateUrl: './tarjeta-padre.component.html',
  styleUrl: './tarjeta-padre.component.css',
})
export class TarjetaPadreComponent {
  personas = [
    { nombre: 'Ana', edad: 21 },
    { nombre: 'Luis', edad: 19 },
    { nombre: 'Marta', edad: 23 },
  ];
}
