import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaEstudianteComponent } from './tarjeta-estudiante.component';

describe('TarjetaEstudianteComponent', () => {
  let component: TarjetaEstudianteComponent;
  let fixture: ComponentFixture<TarjetaEstudianteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaEstudianteComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarjetaEstudianteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
