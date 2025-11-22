import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tarjeta-estudiante',
  imports: [],
  templateUrl: './tarjeta-estudiante.component.html',
  styleUrl: './tarjeta-estudiante.component.css',
})
export class TarjetaEstudianteComponent {
  @Input() nombre: string = '';
  @Input() edad: number = 0;
  @Input() curso: string = '';
  @Input() foto: string = '';
}
