import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../model/employee.model';

@Component({
  selector: 'app-employee-form',
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.css'],
  standalone: false,
})
export class EmployeeFormComponent implements OnInit {
  @Input() employee: Employee | null = null; // null when adding
  @Output() close = new EventEmitter<Employee | null>(); // emit updated/added employee

  employeeForm!: FormGroup;
  professions: string[] = [];
  showAdditionalFields: boolean = false;
  isDarkMode = false;

  constructor(private fb: FormBuilder, private employeeService: EmployeeService) {}

  ngOnInit(): void {
    // Fetch professions dynamically from service
    this.professions = this.employeeService.getProfessions();

    // Initialize Reactive Form
    this.employeeForm = this.fb.group({
      firstName: [this.employee?.firstName || '', Validators.required],
      lastName: [this.employee?.lastName || '', Validators.required],
      email: [this.employee?.email || '', [Validators.required, Validators.email]],
      age: [this.employee?.age || '', [Validators.required, Validators.min(18)]],
      contactNumber: [this.employee?.contactNumber || '', Validators.required],
      profession: [this.employee?.profession || '', Validators.required],
      hobbies: [this.employee?.hobbies || ''],
      additionalContact: [this.employee?.additionalContact || '']
    });
  }

  save() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const formValue = this.employeeForm.value;

    if (this.employee) {
      // Edit existing employee
      this.employeeService.updateEmployee({ ...this.employee, ...formValue }).subscribe({
        next: (updatedEmployee: Employee) => this.close.emit(updatedEmployee),
        error: err => alert('Failed to update employee: ' + err.message)
      });
    } else {
      // Add new employee with sequential ID
      const employees = this.employeeService.getCurrentEmployees(); // ✅ safe access

      // Find max numeric ID
      const numericIds = employees
        .map(e => Number(e.id))
        .filter(id => !isNaN(id));
      const maxId = numericIds.length ? Math.max(...numericIds) : 1050; 

      const newEmployee: Employee = { id: maxId + 1, ...formValue };

      this.employeeService.addEmployee(newEmployee).subscribe({
        next: (addedEmployee: Employee) => this.close.emit(addedEmployee),
        error: err => alert('Failed to add employee: ' + err.message)
      });
    }
  }

  cancel() {
    this.close.emit(null); // Close form without saving
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode; // Toggle dark/light theme
  }
}
