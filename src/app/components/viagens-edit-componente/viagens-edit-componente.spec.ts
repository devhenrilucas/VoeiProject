import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViagensEditComponente } from './viagens-edit-componente';

describe('ViagensEditComponente', () => {
  let component: ViagensEditComponente;
  let fixture: ComponentFixture<ViagensEditComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViagensEditComponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViagensEditComponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
