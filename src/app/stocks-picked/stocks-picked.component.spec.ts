import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StocksPickedComponent } from './stocks-picked.component';

describe('StocksPickedComponent', () => {
  let component: StocksPickedComponent;
  let fixture: ComponentFixture<StocksPickedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StocksPickedComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StocksPickedComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
