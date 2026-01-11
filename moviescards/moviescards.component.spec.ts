import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoviescardsComponent } from './moviescards.component';

describe('MoviescardsComponent', () => {
  let component: MoviescardsComponent;
  let fixture: ComponentFixture<MoviescardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MoviescardsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MoviescardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
