import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Plantations } from './plantations';

describe('Plantations', () => {
  let component: Plantations;
  let fixture: ComponentFixture<Plantations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Plantations],
    }).compileComponents();

    fixture = TestBed.createComponent(Plantations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
