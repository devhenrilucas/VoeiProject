import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViagensItemComponente } from './viagens-item-componente';

describe('ViagensItemComponente', () => {
  let component: ViagensItemComponente;
  let fixture: ComponentFixture<ViagensItemComponente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViagensItemComponente]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViagensItemComponente);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
