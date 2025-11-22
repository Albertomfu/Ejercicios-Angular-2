import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { HijoComponent } from '../hijo/hijo.component';

@Component({
  selector: 'app-padre',
  imports: [CommonModule, HijoComponent],
  templateUrl: './padre.component.html',
  styleUrl: './padre.component.css',
})
export class PadreComponent {
  mensajeRecibido: string = '';
  mostrarMensaje(mensaje: string) {
    this.mensajeRecibido = mensaje;
  }
}
