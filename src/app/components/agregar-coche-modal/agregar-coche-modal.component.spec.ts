import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarCocheModalComponent } from './agregar-coche-modal.component';

describe('AgregarCocheModalComponent', () => {
  let component: AgregarCocheModalComponent;
  let fixture: ComponentFixture<AgregarCocheModalComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AgregarCocheModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
