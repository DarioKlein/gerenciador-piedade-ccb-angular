import { TestBed } from '@angular/core/testing';

import { Familias } from './familias';

describe('Familias', () => {
  let service: Familias;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Familias);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
