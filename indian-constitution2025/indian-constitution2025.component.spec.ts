import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndianConstitution2025Component } from './indian-constitution2025.component';

describe('IndianConstitution2025Component', () => {
  let component: IndianConstitution2025Component;
  let fixture: ComponentFixture<IndianConstitution2025Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndianConstitution2025Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndianConstitution2025Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
