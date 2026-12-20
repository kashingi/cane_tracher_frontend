import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Revenues } from './revenues';

describe('Revenues', () => {
  let component: Revenues;
  let fixture: ComponentFixture<Revenues>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Revenues],
    }).compileComponents();

    fixture = TestBed.createComponent(Revenues);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
