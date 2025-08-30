export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  contactNumber: string;
  profession: string;
  hobbies?: string;
  additionalContact?: number;
}