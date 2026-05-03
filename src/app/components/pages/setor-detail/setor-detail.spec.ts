import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetorDetail } from './setor-detail';

describe('SetorDetail', () => {
  let component: SetorDetail;
  let fixture: ComponentFixture<SetorDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SetorDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(SetorDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
