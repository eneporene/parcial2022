import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Formula1 } from './formula1';

describe('Formula1', () => {
  let component: Formula1;
  let fixture: ComponentFixture<Formula1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formula1],
    }).compileComponents();

    fixture = TestBed.createComponent(Formula1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
