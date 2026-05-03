import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Responsaveis } from './responsaveis';

describe('Responsaveis', () => {
  let component: Responsaveis;
  let fixture: ComponentFixture<Responsaveis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Responsaveis],
    }).compileComponents();

    fixture = TestBed.createComponent(Responsaveis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
