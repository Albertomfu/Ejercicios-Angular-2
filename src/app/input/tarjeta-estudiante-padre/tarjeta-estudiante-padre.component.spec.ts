import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaEstudiantePadreComponent } from './tarjeta-estudiante-padre.component';

describe('TarjetaEstudiantePadreComponent', () => {
  let component: TarjetaEstudiantePadreComponent;
  let fixture: ComponentFixture<TarjetaEstudiantePadreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaEstudiantePadreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarjetaEstudiantePadreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
