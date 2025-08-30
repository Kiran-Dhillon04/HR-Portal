import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject, tap } from "rxjs";
import { Employee } from "../model/employee.model";

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private employeesSubject = new BehaviorSubject<Employee[]>([]);
  employees$ = this.employeesSubject.asObservable();

  jsonUrl = 'http://localhost:4000/employee';

  constructor(private http: HttpClient) {
    this.loadEmployees();
  }

  // Load employees from JSON Server
  loadEmployees() {
    this.http.get<Employee[]>(this.jsonUrl).subscribe({
      next: data => this.employeesSubject.next(data),
      error: err => console.error('Failed to load employees:', err)
    });
  }

  getCurrentEmployees(): Employee[] {
    return [...this.employeesSubject.value]; // safe copy of current array
  }

  getEmployees() {
    return this.employees$;
  }

  // Add new employee
  addEmployee(emp: Employee) {
    return this.http.post<Employee>(this.jsonUrl, emp).pipe(
      tap(newEmp => {
        // always use the ID returned from JSON Server
        const updatedList = [...this.employeesSubject.value, newEmp];
        this.employeesSubject.next(updatedList);
      })
    );
  }

  // Update existing employee
  updateEmployee(emp: Employee) {
    return this.http.put<Employee>(`${this.jsonUrl}/${emp.id}`, emp).pipe(
      tap(updatedEmp => {
        const current = this.employeesSubject.value;
        const index = current.findIndex(e => e.id === updatedEmp.id);
        if (index !== -1) {
          current[index] = updatedEmp; // replace the object
          this.employeesSubject.next([...current]); // emit updated array
        }
      })
    );
  }

  // Delete employee
  deleteEmployee(id: number) {
    return this.http.delete(`${this.jsonUrl}/${id}`).pipe(
      tap(() => {
        const current = this.employeesSubject.value;
        this.employeesSubject.next(current.filter(e => e.id !== id)); // emit updated array
      })
    );
  }

  getProfessions(): string[] {
    const current = this.employeesSubject.value;
    const allProfessions = current.map(e => e.profession);
    return Array.from(new Set(allProfessions));
  }
}
