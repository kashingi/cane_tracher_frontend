import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FieldOperations } from './field-operations';

describe('FieldOperations', () => {
  let component: FieldOperations;
  let fixture: ComponentFixture<FieldOperations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldOperations],
    }).compileComponents();

    fixture = TestBed.createComponent(FieldOperations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
