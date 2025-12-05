import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { OrderConfirmationComponent } from './order-confirmation.component';

describe('OrderConfirmationComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderConfirmationComponent],
      providers: [
        { provide: ActivatedRoute, useValue: { queryParamMap: of(new Map()) } }
      ]
    }).compileComponents();
  });

  it('should create the confirmation component', () => {
    const fixture = TestBed.createComponent(OrderConfirmationComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
