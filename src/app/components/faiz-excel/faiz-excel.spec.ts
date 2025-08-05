import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaizExcel } from './faiz-excel';

describe('FaizExcel', () => {
  let component: FaizExcel;
  let fixture: ComponentFixture<FaizExcel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FaizExcel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaizExcel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
