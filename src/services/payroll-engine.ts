import { TaxBracket, Employee, Payslip } from '../types';

export const PRIMARY_REBATE = 17235;

export const INITIAL_TAX_BRACKETS: TaxBracket[] = [
  { id: '1', min: 0, max: 237100, baseAmount: 0, rate: 0.18 },
  { id: '2', min: 237101, max: 370500, baseAmount: 42678, rate: 0.26 },
  { id: '3', min: 370501, max: 512800, baseAmount: 77362, rate: 0.31 },
  { id: '4', min: 512801, max: 673000, baseAmount: 121475, rate: 0.36 },
  { id: '5', min: 673001, max: 857900, baseAmount: 179147, rate: 0.39 },
  { id: '6', min: 857901, max: 1817000, baseAmount: 251258, rate: 0.41 },
  { id: '7', min: 1817001, max: null, baseAmount: 644489, rate: 0.45 },
];

export const MOCK_EMPLOYEES: Employee[] = [
  { 
    id: '1', 
    name: 'Thabo Mbeki', 
    position: 'Senior Developer', 
    department: 'Engineering', 
    baseSalary: 45000, 
    taxNumber: '1234567890', 
    joinedDate: '2022-01-15',
    avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a5ff433-be57-42f2-9233-c1147aa7baf8/employee-1-4984d32e-1776868703748.webp'
  },
  { 
    id: '2', 
    name: 'Zanele Ndlovu', 
    position: 'HR Manager', 
    department: 'People', 
    baseSalary: 38000, 
    taxNumber: '0987654321', 
    joinedDate: '2021-06-10',
    avatar: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a5ff433-be57-42f2-9233-c1147aa7baf8/employee-2-24f4e8d3-1776868702993.webp'
  },
  { id: '3', name: 'Johan Smith', position: 'Accountant', department: 'Finance', baseSalary: 32000, taxNumber: '1122334455', joinedDate: '2023-03-20' },
];

export const MOCK_PAYSLIPS: Payslip[] = [
  { id: 'p1', employeeId: '1', employeeName: 'Thabo Mbeki', period: 'October 2024', grossPay: 45000, paye: 8200, uif: 177.12, totalDeductions: 8377.12, netPay: 36622.88, dateGenerated: '2024-10-31' },
  { id: 'p2', employeeId: '2', employeeName: 'Zanele Ndlovu', period: 'October 2024', grossPay: 38000, paye: 6400, uif: 177.12, totalDeductions: 6577.12, netPay: 31422.88, dateGenerated: '2024-10-31' },
];

export const calculatePayroll = (grossMonthly: number, taxBrackets: TaxBracket[] = INITIAL_TAX_BRACKETS) => {
  const annualGross = grossMonthly * 12;
  
  let payeAnnual = 0;
  const bracket = [...taxBrackets].reverse().find(b => annualGross >= b.min);
  
  if (bracket) {
    const excess = annualGross - (bracket.min > 0 ? bracket.min - 1 : 0);
    payeAnnual = bracket.baseAmount + (excess * bracket.rate);
  }

  const taxableAnnual = Math.max(0, payeAnnual - PRIMARY_REBATE);
  const payeMonthly = taxableAnnual / 12;

  const uifMonthly = Math.min(grossMonthly * 0.01, 177.12);
  
  const totalDeductions = payeMonthly + uifMonthly;
  const netPay = grossMonthly - totalDeductions;

  return {
    paye: payeMonthly,
    uif: uifMonthly,
    totalDeductions,
    netPay
  };
};