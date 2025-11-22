import { Component } from '@angular/core';

@Component({
  selector: 'app-contador',
  imports: [],
  templateUrl: './contador.component.html',
  styleUrl: './contador.component.css',
})
export class ContadorComponent {
  valor = 0;

  ngOnInit(): void {}
  incrementar() {
    this.valor++;
  }

  decrementar() {
    this.valor--;
  }
}
