import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieSingleCardComponent } from './movie-single-card.component';

describe('MovieSingleCardComponent', () => {
  let component: MovieSingleCardComponent;
  let fixture: ComponentFixture<MovieSingleCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MovieSingleCardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieSingleCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
