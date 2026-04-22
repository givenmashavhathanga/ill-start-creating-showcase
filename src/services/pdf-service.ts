import { pdf } from '@react-pdf/renderer';
import { saveAs } from 'file-saver';
import { PayslipPDF } from '../components/payslip/PayslipPDF';
import { Employee, Payslip } from '../types';

/**
 * Generates and triggers download for a payslip PDF
 */
export const downloadPayslipPDF = async (payslip: Payslip, employee: Employee) => {
  try {
    const doc = <PayslipPDF payslip={payslip} employee={employee} />;
    const blob = await pdf(doc).toBlob();
    saveAs(blob, `payslip_${employee.name.replace(/\s+/g, '_')}_${payslip.period.replace(/\s+/g, '_')}.pdf`);
  } catch (error) {
    console.error('Failed to generate PDF:', error);
    throw error;
  }
};