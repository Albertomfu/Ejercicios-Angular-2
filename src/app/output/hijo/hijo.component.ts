import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-hijo',
  imports: [],
  templateUrl: './hijo.component.html',
  styleUrl: './hijo.component.css',
})
export class HijoComponent {
  @Output() mensajeParaPadre = new EventEmitter<string>();
  enviarAlPadre() {
    this.mensajeParaPadre.emit('¡Hola desde el hijo!');
  }
}
