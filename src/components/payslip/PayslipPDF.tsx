import { 
  Document, 
  Page, 
  Text, 
  View, 
  StyleSheet, 
  Font 
} from '@react-pdf/renderer';
import { Employee, Payslip } from '../../types';

// Standard fonts
const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 9,
    fontFamily: 'Helvetica',
    color: '#333',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    borderBottom: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10,
  },
  companyName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1a365d',
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2b6cb0',
    textAlign: 'right',
  },
  infoSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 4,
  },
  infoColumn: {
    flexDirection: 'column',
    gap: 4,
  },
  label: {
    color: '#64748b',
    fontWeight: 'bold',
    fontSize: 8,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  table: {
    width: '100%',
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#2b6cb0',
    color: '#fff',
    padding: 6,
    fontWeight: 'bold',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottom: 1,
    borderBottomColor: '#edf2f7',
    padding: 6,
  },
  colCode: { width: '15%' },
  colDesc: { width: '45%' },
  colQty: { width: '10%', textAlign: 'right' },
  colRate: { width: '15%', textAlign: 'right' },
  colAmount: { width: '15%', textAlign: 'right' },
  
  sectionTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    backgroundColor: '#ebf4ff',
    padding: 4,
    marginTop: 10,
    color: '#2b6cb0',
  },
  totalsSection: {
    marginTop: 20,
    borderTop: 2,
    borderTopColor: '#2b6cb0',
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  totalBox: {
    width: '40%',
    gap: 5,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 2,
  },
  netPayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#2b6cb0',
    color: '#fff',
    padding: 10,
    marginTop: 10,
    borderRadius: 4,
  },
  netPayLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  netPayValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    right: 30,
    borderTop: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 8,
  }
});

interface PayslipPDFProps {
  payslip: Payslip;
  employee: Employee;
}

export const PayslipPDF = ({ payslip, employee }: PayslipPDFProps) => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>GLOBAL TECH SOLUTIONS SA (PTY) LTD</Text>
            <Text>123 Sandton Drive, Johannesburg, 2196</Text>
            <Text>Reg No: 2015/123456/07</Text>
            <Text>VAT No: 4010203040</Text>
            <Text>Tax No: 9876543210</Text>
          </View>
          <View>
            <Text style={styles.title}>PAYSLIP</Text>
            <Text style={{ textAlign: 'right', marginTop: 10 }}>Period: {payslip.period}</Text>
            <Text style={{ textAlign: 'right' }}>Date: {payslip.dateGenerated}</Text>
          </View>
        </View>

        {/* Employee Info */}
        <View style={styles.infoSection}>
          <View style={styles.infoColumn}>
            <Text style={styles.label}>Employee Name</Text>
            <Text style={styles.value}>{employee.name}</Text>
            <Text style={styles.label}>Employee ID</Text>
            <Text style={styles.value}>EMP-{employee.id}</Text>
          </View>
          <View style={styles.infoColumn}>
            <Text style={styles.label}>Department</Text>
            <Text style={styles.value}>{employee.department}</Text>
            <Text style={styles.label}>Designation</Text>
            <Text style={styles.value}>{employee.position}</Text>
          </View>
          <View style={styles.infoColumn}>
            <Text style={styles.label}>Income Tax Ref</Text>
            <Text style={styles.value}>{employee.taxNumber}</Text>
            <Text style={styles.label}>Pay Frequency</Text>
            <Text style={styles.value}>Monthly</Text>
          </View>
        </View>

        {/* Earnings */}
        <Text style={styles.sectionTitle}>EARNINGS</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.colCode}>Code</Text>
            <Text style={styles.colDesc}>Description</Text>
            <Text style={styles.colQty}>Hours</Text>
            <Text style={styles.colRate}>Rate</Text>
            <Text style={styles.colAmount}>Amount (R)</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.colCode}>1001</Text>
            <Text style={styles.colDesc}>Basic Salary</Text>
            <Text style={styles.colQty}>160.00</Text>
            <Text style={styles.colRate}>-</Text>
            <Text style={styles.colAmount}>{payslip.grossPay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
          </View>
          {/* Empty rows to mimic style */}
          <View style={styles.tableRow}><Text style={styles.colDesc}> </Text></View>
        </View>

        {/* Deductions */}
        <Text style={styles.sectionTitle}>DEDUCTIONS</Text>
        <View style={styles.table}>
          <View style={styles.tableHeader}>
            <Text style={styles.colCode}>Code</Text>
            <Text style={styles.colDesc}>Description</Text>
            <Text style={[styles.colAmount, { width: '40%' }]}>Amount (R)</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.colCode}>8001</Text>
            <Text style={styles.colDesc}>PAYE (Income Tax)</Text>
            <Text style={[styles.colAmount, { width: '40%' }]}>{payslip.paye.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.colCode}>8002</Text>
            <Text style={styles.colDesc}>UIF Employee</Text>
            <Text style={[styles.colAmount, { width: '40%' }]}>{payslip.uif.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
          </View>
        </View>

        {/* Company Contributions */}
        <Text style={styles.sectionTitle}>COMPANY CONTRIBUTIONS</Text>
        <View style={styles.table}>
          <View style={styles.tableRow}>
            <Text style={styles.colDesc}>UIF Company</Text>
            <Text style={[styles.colAmount, { width: '40%' }]}>{payslip.uif.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.colDesc}>Skills Development Levy (SDL)</Text>
            <Text style={[styles.colAmount, { width: '40%' }]}>{(payslip.grossPay * 0.01).toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
          </View>
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalBox}>
            <View style={styles.totalRow}>
              <Text style={styles.label}>Gross Earnings</Text>
              <Text style={styles.value}>R {payslip.grossPay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
            </View>
            <View style={styles.totalRow}>
              <Text style={styles.label}>Total Deductions</Text>
              <Text style={styles.value}>R {payslip.totalDeductions.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
            </View>
            <View style={styles.netPayRow}>
              <Text style={styles.netPayLabel}>NET PAY</Text>
              <Text style={styles.netPayValue}>R {payslip.netPay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</Text>
            </View>
          </View>
        </View>

        {/* Bank Details */}
        <View style={{ marginTop: 30, borderTop: 1, borderTopColor: '#eee', paddingTop: 10 }}>
          <Text style={styles.label}>Bank Details</Text>
          <Text style={{ fontSize: 9 }}>First National Bank • Account: ****4567 • Branch: 250655</Text>
        </View>

        <Text style={styles.footer}>
          This is a computer generated payslip and does not require a signature. 
          Generated by ZAPayroll on {new Date().toLocaleString()}.
        </Text>
      </Page>
    </Document>
  );
};