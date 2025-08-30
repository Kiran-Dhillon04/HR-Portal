import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeMedicalComponent } from './employee-medical.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('EmployeeMedical', () => {
  let component: EmployeeMedicalComponent;
  let fixture: ComponentFixture<EmployeeMedicalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeMedicalComponent],
      imports: [HttpClientTestingModule],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeMedicalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
