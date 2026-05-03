import { TestBed } from '@angular/core/testing';

import { Responsaveis } from './responsaveis';

describe('Responsaveis', () => {
  let service: Responsaveis;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Responsaveis);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
