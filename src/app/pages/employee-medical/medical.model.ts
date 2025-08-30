export interface MedicalDetail {
  id: number;
  policyName: string;
  salary: number;
  claimedAmount: number;
  numberOfDependents: number;

  // calculated fields (optional)
  policyMaxAmount?: number;
  balanceLeft?: number;
}
