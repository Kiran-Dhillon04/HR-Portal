import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { HttpClient } from '@angular/common/http';

interface Employee {
  age: number;
  profession: string;
}

interface Medical {
  claimedAmount: number;
}

@Component({
  selector: 'app-employee-charts',
  templateUrl: './employee-charts.component.html',
  styleUrls: ['./employee-charts.component.css'],
  standalone:false,
})
export class EmployeeChartsComponent implements OnInit {
  errorMessage: string = '';

  // Bar Chart (Age Groups)
  barChartData: ChartData<'bar'> = { labels: [], datasets: [{ data: [], label: 'Employees' }] };
  barChartOptions: ChartOptions<'bar'> = { responsive: true };

  // Pie Chart (Professions)
  pieChartData: ChartData<'pie'> = { labels: [], datasets: [{ data: [], label: 'Professions' }] };
  pieChartOptions: ChartOptions<'pie'> = { responsive: true };

  // Line Chart (Average Claimed Amount per Month)
  lineChartData: ChartData<'line'> = { 
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], 
    datasets: [{ data: [], label: 'Avg Claimed Amount (₹)' }] 
  };
  lineChartOptions: ChartOptions<'line'> = { responsive: true };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadChartData();
  }


  // Retry button logic
  retry(): void {
    this.loadChartData();
  }

  loadChartData(): void {
    this.http.get<{ employee: Employee[]; medical: Medical[] }>('assets/db.json').subscribe({
      next: (data) => {
        this.errorMessage = '';

        const employees = data.employee;
        const medicals = data.medical;

        // --- Bar Chart: Age Groups ---
        const ageGroups: Record<string, number> = { '20-30':0, '31-40':0, '41-50':0, '51+':0 };
        employees.forEach(emp => {
          const age = emp.age || 25;
          if(age <= 30) ageGroups['20-30']++;
          else if(age <= 40) ageGroups['31-40']++;
          else if(age <= 50) ageGroups['41-50']++;
          else ageGroups['51+']++;
        });
        this.barChartData.labels = Object.keys(ageGroups);
        this.barChartData.datasets[0].data = Object.values(ageGroups);

        // --- Pie Chart: Professions ---
        const professions: Record<string, number> = {};
        employees.forEach(emp => {
          const prof = emp.profession || 'Unknown';
          professions[prof] = (professions[prof] || 0) + 1;
        });
        this.pieChartData.labels = Object.keys(professions);
        this.pieChartData.datasets[0].data = Object.values(professions);

        // --- Line Chart: Avg Claimed Amount ---
        const monthlyTotals = Array(12).fill(0);
        const monthlyCounts = Array(12).fill(0);
        medicals.forEach(record => {
          const monthIndex = Math.floor(Math.random() * 12); // random month for mock
          monthlyTotals[monthIndex] += record.claimedAmount || 0;
          monthlyCounts[monthIndex]++;
        });
        this.lineChartData.datasets[0].data = monthlyTotals.map((total, i) =>
          Math.round(total / (monthlyCounts[i] || 1))
        );
      },
      error: (err) => {
        console.error('Error loading chart data', err);
        this.errorMessage = 'Failed to load chart data. Please try again later.';
      }
    });
  }
}
