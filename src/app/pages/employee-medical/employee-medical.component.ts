import { Component, OnInit } from '@angular/core';
import { MedicalService } from './medical.service';
import { MedicalDetail } from './medical.model';

@Component({
  selector: 'app-employee-medical',
  templateUrl: './employee-medical.component.html',
  styleUrls: ['./employee-medical.component.css'],
  standalone:false,
})
export class EmployeeMedicalComponent implements OnInit {
  medicals: any[] = []; 
  totalDependents = 0;

  modalTitle = '';
  selectedMedical: MedicalDetail | null = null;
  isModalOpen = false;

  constructor(private medicalService: MedicalService) {}

  ngOnInit(): void {
    this.loadMedicals();
  }

  loadMedicals() {
    this.medicalService.getAll().subscribe(data => {
      this.medicals = data.map(emp => {
        const policyMaxAmount = emp.salary <= 500000 ? 1000000 : emp.salary * 2.5;
        const balanceLeft = policyMaxAmount - emp.claimedAmount;
        return { ...emp, policyMaxAmount, balanceLeft };
      });
      this.totalDependents = this.medicals.reduce((sum, emp) => sum + emp.numberOfDependents, 0);
    });
  }

  openAddModal() {
    this.modalTitle = 'Add Employee Medical Details';
    this.selectedMedical = {
      id: 0,
      policyName: '',
      salary: 0,
      claimedAmount: 0,
      numberOfDependents: 0
    };
    this.isModalOpen = true;
  }

  openEditModal(emp: MedicalDetail) {
    this.modalTitle = 'Edit Employee Medical Details';
    this.selectedMedical = { ...emp };
    this.isModalOpen = true;
  }

  saveMedical() {
    if (!this.selectedMedical) return;

    if (this.selectedMedical.id === 0) {
      this.medicalService.add(this.selectedMedical).subscribe(() => {
        this.loadMedicals();
        this.closeModal();
      });
    } else {
      this.medicalService.update(this.selectedMedical).subscribe(() => {
        this.loadMedicals();
        this.closeModal();
      });
    }
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedMedical = null;
  }
}
