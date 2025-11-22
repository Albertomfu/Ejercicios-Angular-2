import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TarjetaPadreComponent } from './tarjeta-padre.component';

describe('TarjetaPadreComponent', () => {
  let component: TarjetaPadreComponent;
  let fixture: ComponentFixture<TarjetaPadreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaPadreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TarjetaPadreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
