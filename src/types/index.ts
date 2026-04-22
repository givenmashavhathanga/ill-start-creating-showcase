export type Role = 'ADMIN' | 'MANAGER' | 'EMPLOYEE';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  baseSalary: number;
  taxNumber: string;
  joinedDate: string;
  avatar?: string;
}

export interface Payslip {
  id: string;
  employeeId: string;
  employeeName: string;
  period: string;
  grossPay: number;
  paye: number;
  uif: number;
  totalDeductions: number;
  netPay: number;
  dateGenerated: string;
}

export interface TaxBracket {
  id: string;
  min: number;
  max: number | null;
  baseAmount: number;
  rate: number;
}