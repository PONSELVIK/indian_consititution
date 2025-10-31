import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ic2025HeropageComponent } from './ic2025-heropage.component';

describe('Ic2025HeropageComponent', () => {
  let component: Ic2025HeropageComponent;
  let fixture: ComponentFixture<Ic2025HeropageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Ic2025HeropageComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ic2025HeropageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
