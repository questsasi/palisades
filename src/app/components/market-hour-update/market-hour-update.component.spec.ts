import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarketHourUpdateComponent } from './market-hour-update.component';

describe('MarketHourUpdateComponent', () => {
  let component: MarketHourUpdateComponent;
  let fixture: ComponentFixture<MarketHourUpdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MarketHourUpdateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MarketHourUpdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
