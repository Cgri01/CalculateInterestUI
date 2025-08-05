import { TestBed } from '@angular/core/testing';

import { Faiz } from './faiz';

describe('Faiz', () => {
  let service: Faiz;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Faiz);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
