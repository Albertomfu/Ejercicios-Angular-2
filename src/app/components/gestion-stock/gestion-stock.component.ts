import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-gestion-stock',
  imports: [CommonModule],
  templateUrl: './gestion-stock.component.html',
  styleUrl: './gestion-stock.component.css',
})
export class GestionStockComponent {
  productos = [
    { nombre: 'Palets', cantidad: 10 },
    { nombre: 'Cajas', cantidad: 25 },
    { nombre: 'Contenedores', cantidad: 5 },
  ];
  sumarStock(producto: any) {
    producto.cantidad++;
  }
  restarStock(producto: any) {
    if (producto.cantidad > 0) producto.cantidad--;
  }
}
