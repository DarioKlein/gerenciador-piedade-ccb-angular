import { TestBed } from '@angular/core/testing';

import { Bairros } from './bairros';

describe('Bairros', () => {
  let service: Bairros;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Bairros);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
