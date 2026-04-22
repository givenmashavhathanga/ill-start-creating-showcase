# Upgrade Payslip to Sage Pastel Style

## 1. Library Installation
- [x] Install `@react-pdf/renderer` for PDF generation.

## 2. Component Development
- Create `src/components/payslip/PayslipPDF.tsx`:
  - Design a high-fidelity Sage Pastel style template.
  - Include sections for:
    - Company Details (Logo placeholder, Reg No, VAT No)
    - Employee Information (Name, ID, Tax No, Pay Frequency)
    - Earnings Table (Basic Salary, Allowances)
    - Deductions Table (PAYE, UIF, Pension)
    - Company Contributions (UIF Co, SDL)
    - Totals & Net Pay (Highlighted)
    - Bank Details & Leave Balances
  - Use professional typography and borders.

## 3. Service Integration
- Create `src/services/pdf-service.tsx`:
  - Implement `generatePayslipPDF` using `pdf()` from `@react-pdf/renderer`.
  - Implement `downloadPayslip` to trigger browser download.

## 4. UI Integration
- Update `src/features/dashboard/DashboardPage.tsx`:
  - Replace current placeholder "Download PDF" button logic with `pdf-service` call.
  - Ensure `PayslipModal` shows a preview or a working download link.
- Update `src/features/payroll/PayrollRunPage.tsx`:
  - Add a "Download" action for each employee in the run list.

## 5. Testing
- Verify PDF layout matches Sage Pastel aesthetic.
- Ensure all calculations and data points are correctly mapped.
