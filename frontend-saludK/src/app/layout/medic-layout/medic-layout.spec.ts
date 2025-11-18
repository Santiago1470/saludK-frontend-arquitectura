import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicLayout } from './medic-layout';

describe('MedicLayout', () => {
  let component: MedicLayout;
  let fixture: ComponentFixture<MedicLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
