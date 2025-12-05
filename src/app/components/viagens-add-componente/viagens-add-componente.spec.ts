import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViagensAddComponente } from './viagens-add-componente';

describe('ViagensAddComponente', () => {
  let component: ViagensAddComponente;
  let fixture: ComponentFixture<ViagensAddComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViagensAddComponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViagensAddComponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
