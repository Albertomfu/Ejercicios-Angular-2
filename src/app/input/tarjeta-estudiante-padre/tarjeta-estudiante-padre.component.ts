import { Component } from '@angular/core';
import { TarjetaEstudianteComponent } from '../tarjeta-estudiante/tarjeta-estudiante.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarjeta-estudiante-padre',
  imports: [TarjetaEstudianteComponent, CommonModule],
  templateUrl: './tarjeta-estudiante-padre.component.html',
  styleUrl: './tarjeta-estudiante-padre.component.css',
})
export class TarjetaEstudiantePadreComponent {
  estudiantes = [
    {
      nombre: 'María García',
      edad: 20,
      curso: 'Desarrollo Web',
      foto: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
      nombre: 'Juan Pérez',
      edad: 22,
      curso: 'Ciberseguridad',
      foto: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
    {
      nombre: 'Ana López',
      edad: 21,
      curso: 'Análisis de Datos',
      foto: 'https://randomuser.me/api/portraits/women/2.jpg',
    },
  ];
}
