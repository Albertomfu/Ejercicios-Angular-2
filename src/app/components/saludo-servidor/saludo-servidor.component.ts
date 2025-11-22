import { Component, inject } from '@angular/core';
import { SaludoService } from '../../services/saludo.service';

@Component({
  selector: 'app-saludo-servidor',
  imports: [],
  templateUrl: './saludo-servidor.component.html',
  styleUrl: './saludo-servidor.component.css',
})
export class SaludoServidorComponent {
  saludoService = inject(SaludoService);

  mensaje = this.saludoService.obtenerSaludo();
}
