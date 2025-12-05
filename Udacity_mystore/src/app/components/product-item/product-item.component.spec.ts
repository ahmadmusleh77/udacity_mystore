import { TestBed } from '@angular/core/testing';
import { ProductItemComponent } from './product-item.component';

describe('ProductItemComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductItemComponent]
    }).compileComponents();
  });

  it('should create the product item', () => {
    const fixture = TestBed.createComponent(ProductItemComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });
});
