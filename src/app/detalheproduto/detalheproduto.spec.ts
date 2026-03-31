import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detalheproduto } from './detalheproduto';

describe('Detalheproduto', () => {
  let component: Detalheproduto;
  let fixture: ComponentFixture<Detalheproduto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detalheproduto]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detalheproduto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
