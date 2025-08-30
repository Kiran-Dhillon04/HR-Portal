import { Component, OnInit, OnDestroy } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../model/employee.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css'],
})
export class EmployeeListComponent implements OnInit, OnDestroy {
  // 🔹 Sorting
  sortColumn: string = '';
  sortDirection: 'asc' | 'desc' = 'asc';

  // 🔹 Filtering/Search
  searchTerm: string = '';
  ageFilter: string = '';
  professionFilter: string = '';

  // 🔹 Employee Data
  employees: Employee[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  // 🔹 Modal
  selectedEmployee: Employee | null = null;
  showModal: boolean = false;

  // 🔹 Pagination
  currentPage: number = 1;
  itemsPerPage: number = 10;

  private subscription!: Subscription;

  constructor(private employeeService: EmployeeService) {}

  // 🔹 Lifecycle Hooks
  ngOnInit(): void {
    this.fetchEmployees();
  }

  ngOnDestroy(): void {
    if (this.subscription) this.subscription.unsubscribe();
  }

  // 🔹 Fetch Employees from API
  fetchEmployees() {
    if (this.subscription) this.subscription.unsubscribe();

    this.loading = true;
    this.errorMessage = '';

    this.subscription = this.employeeService.getEmployees().subscribe({
      next: (data) => {
        setTimeout(() => {
          this.employees = data || [];
          this.loading = false;
        }, 500);
      },
      error: () => {
        this.errorMessage = 'Failed to load employees. Please try again.';
        this.loading = false;
      },
    });
  }

  // 🔹 Filtering + Sorting
  get filteredEmployees() {
    let result = this.employees.filter((emp) => {
      // Search
      const term = this.searchTerm.toLowerCase();
      const matchesSearch =
        !this.searchTerm ||
        emp.firstName?.toLowerCase().includes(term) ||
        emp.lastName?.toLowerCase().includes(term) ||
        emp.email?.toLowerCase().includes(term);

      // Age Filter
      let matchesAge = true;
      if (this.ageFilter && this.ageFilter.includes('-')) {
        const [min, max] = this.ageFilter.split('-').map(Number);
        matchesAge = emp.age >= min && emp.age <= max;
      }

      // Profession Filter
      const matchesProfession = !this.professionFilter
        ? true
        : emp.profession === this.professionFilter;

      return matchesSearch && matchesAge && matchesProfession;
    });

    // Sorting
    if (this.sortColumn) {
      result = result.sort((a: any, b: any) => {
        const valA = a[this.sortColumn] ?? '';
        const valB = b[this.sortColumn] ?? '';
        if (valA < valB) return this.sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return this.sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }

  sortData(column: string) {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = column;
      this.sortDirection = 'asc';
    }
  }

  // 🔹 Pagination
  get paginatedEmployees() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredEmployees.slice(
      startIndex,
      startIndex + this.itemsPerPage
    );
  }

  totalPages(): number {
    return Math.ceil(this.filteredEmployees.length / this.itemsPerPage);
  }

  changePage(pageNum: number) {
    if (pageNum >= 1 && pageNum <= this.totalPages()) {
      this.currentPage = pageNum;
    }
  }

  // 🔹 Delete Employee
  deleteEmployee(id: number) {
    const confirmDelete = confirm(
      'Are you sure you want to delete this employee?'
    );
    if (!confirmDelete) return;

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => {
        // Remove locally for UI update
        this.employees = this.employees.filter((e) => e.id !== id);

        // Adjust pagination if current page exceeds total
        const totalPagesAfterDelete = this.totalPages();
        if (this.currentPage > totalPagesAfterDelete) {
          this.currentPage = totalPagesAfterDelete || 1;
        }
      },
      error: (err) => alert('Failed to delete employee: ' + err.message),
    });
  }

  // 🔹 Edit/Add Employee Modal
  editEmployee(emp: Employee) {
    this.selectedEmployee = { ...emp }; // clone
    this.showModal = true;
  }

  addEmployee() {
    this.selectedEmployee = null;
    this.showModal = true;
  }

  closeModal(result: Employee | null) {
    this.showModal = false;

    if (!result) return;

    if (this.selectedEmployee) {
      // Edit
      const index = this.employees.findIndex((e) => e.id === result.id);
      if (index !== -1) this.employees[index] = result;
    } else {
      // Add
      this.employees.push(result);
    }

    this.selectedEmployee = null;
  }
}
