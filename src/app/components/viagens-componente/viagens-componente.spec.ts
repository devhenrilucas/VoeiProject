import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViagensComponente } from './viagens-componente';

describe('ViagensComponente', () => {
  let component: ViagensComponente;
  let fixture: ComponentFixture<ViagensComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViagensComponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViagensComponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
