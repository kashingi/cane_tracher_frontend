import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainLaylout } from './main-laylout';

describe('MainLaylout', () => {
  let component: MainLaylout;
  let fixture: ComponentFixture<MainLaylout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLaylout],
    }).compileComponents();

    fixture = TestBed.createComponent(MainLaylout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
