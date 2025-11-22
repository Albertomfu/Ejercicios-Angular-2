import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipe',
  imports: [DatePipe, CurrencyPipe, UpperCasePipe],
  templateUrl: './pipe.component.html',
  styleUrl: './pipe.component.css',
})
export class PipeComponent {
  // title = 'proyectos';
  hoy = new Date();
  mensaje = 'bienvenido a angular';
  precio = 1234.56;
}
