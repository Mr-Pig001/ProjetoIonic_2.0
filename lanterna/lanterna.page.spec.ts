import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanternaPage } from './lanterna.page';

describe('LanternaPage', () => {
  let component: LanternaPage;
  let fixture: ComponentFixture<LanternaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LanternaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
