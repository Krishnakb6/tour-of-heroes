import { TestBed } from '@angular/core/testing';

import { Hero1 } from './hero1';

describe('Hero1', () => {
  let service: Hero1;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Hero1);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
