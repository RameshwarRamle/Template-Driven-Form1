import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AmazonCardsComponent } from './amazon-cards.component';

describe('AmazonCardsComponent', () => {
  let component: AmazonCardsComponent;
  let fixture: ComponentFixture<AmazonCardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AmazonCardsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AmazonCardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
