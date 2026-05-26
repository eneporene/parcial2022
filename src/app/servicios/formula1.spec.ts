import { TestBed } from '@angular/core/testing';

import { Formula1 } from './formula1';

describe('Formula1', () => {
  let service: Formula1;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Formula1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
