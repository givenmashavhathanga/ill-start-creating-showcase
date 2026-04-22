import React, { useState } from 'react';
import { 
  Users, 
  Calculator, 
  FileText, 
  ShieldCheck, 
  TrendingUp, 
  Plus, 
  ChevronRight,
  Download,
  Printer,
  Loader2
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent } from '../../components/ui/dialog';
import { Employee, Payslip, Role } from '../../types';
import { MOCK_PAYSLIPS, MOCK_EMPLOYEES } from '../../services/payroll-engine';
import { downloadPayslipPDF } from '../../services/pdf-service';
import { toast } from 'sonner';

const PayslipModal = ({ payslip, onClose }: { payslip: Payslip | null, onClose: () => void }) => {
  const [isDownloading, setIsDownloading] = useState(false);
  
  if (!payslip) return null;

  const employee = MOCK_EMPLOYEES.find(e => e.id === payslip.employeeId) || MOCK_EMPLOYEES[0];

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadPayslipPDF(payslip, employee);
      toast.success('Payslip downloaded successfully');
    } catch (error) {
      toast.error('Failed to download payslip');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Dialog open={!!payslip} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 border-none">
        <div className="bg-white p-12 text-slate-900 font-sans shadow-2xl" id="payslip-content">
          {/* Preview of the Sage Pastel Style in UI */}
          <div className="flex justify-between border-b-2 border-blue-600 pb-8">
            <div>
              <h1 className="text-3xl font-bold uppercase tracking-widest text-blue-600">Payslip</h1>
              <div className="mt-4 space-y-1">
                <p className="font-bold">GLOBAL TECH SOLUTIONS SA (PTY) LTD</p>
                <p className="text-sm text-slate-600">Reg No: 2015/123456/07</p>
                <p className="text-sm text-slate-600">VAT No: 4010203040</p>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-100 text-left min-w-[200px]">
                <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">Pay Period</p>
                <p className="font-bold text-lg">{payslip.period}</p>
                <div className="mt-4">
                  <p className="text-[10px] uppercase text-slate-400 font-bold mb-1">Date Generated</p>
                  <p className="font-medium">{payslip.dateGenerated}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 my-10">
            <div className="space-y-4">
              <div>
                <p className="text-[10px] uppercase text-slate-400 font-bold">Employee Details</p>
                <p className="text-xl font-bold">{payslip.employeeName}</p>
                <p className="text-sm text-slate-600 font-medium">EMP-{payslip.employeeId} • {employee.position}</p>
              </div>
              <div className="flex gap-8">
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-bold">Tax Number</p>
                  <p className="text-sm font-semibold">{employee.taxNumber}</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase text-slate-400 font-bold">Department</p>
                  <p className="text-sm font-semibold">{employee.department}</p>
                </div>
              </div>
            </div>
            <div className="space-y-4 text-right flex flex-col items-end">
              <div className="bg-blue-50/50 p-4 rounded-lg inline-block text-right border border-blue-100/50">
                <p className="text-[10px] uppercase text-blue-600 font-bold mb-1">Payment Method</p>
                <p className="text-sm font-bold">EFT Transfer</p>
                <p className="text-xs text-slate-500">First National Bank • ****4567</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 text-[10px] uppercase font-bold text-slate-500">Description</th>
                  <th className="p-4 text-[10px] uppercase font-bold text-slate-500 text-right">Earnings (R)</th>
                  <th className="p-4 text-[10px] uppercase font-bold text-slate-500 text-right">Deductions (R)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr>
                  <td className="p-4 text-sm font-medium">Basic Salary</td>
                  <td className="p-4 text-sm text-right">{payslip.grossPay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="p-4 text-sm text-right">-</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-medium">PAYE (Income Tax)</td>
                  <td className="p-4 text-sm text-right">-</td>
                  <td className="p-4 text-sm text-right text-red-600">{payslip.paye.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr>
                  <td className="p-4 text-sm font-medium">UIF Contribution</td>
                  <td className="p-4 text-sm text-right">-</td>
                  <td className="p-4 text-sm text-right text-red-600">{payslip.uif.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                </tr>
                <tr className="bg-slate-50/30">
                  <td className="p-4 text-[10px] font-bold uppercase text-slate-400">Totals</td>
                  <td className="p-4 text-sm font-bold text-right">{payslip.grossPay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="p-4 text-sm font-bold text-right text-red-600">{payslip.totalDeductions.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex justify-end">
            <div className="w-full max-w-xs space-y-4">
              <div className="flex justify-between items-center text-xl font-bold bg-blue-600 text-white p-6 rounded-2xl shadow-xl shadow-blue-500/20">
                <span className="text-sm uppercase tracking-wider opacity-80">Net Pay</span>
                <span className="text-2xl">R {payslip.netPay.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-end">
            <div className="text-[10px] text-slate-400 max-w-md">
              <p className="font-bold mb-1">SARS COMPLIANCE NOTICE</p>
              <p>This payslip is generated in accordance with the Basic Conditions of Employment Act. Data is synced with the latest 2024/2025 SARS tax brackets.</p>
            </div>
            <div className="flex gap-3 no-print">
              <Button variant="outline" onClick={() => window.print()} className="gap-2 border-slate-200">
                <Printer size={16} /> Print
              </Button>
              <Button 
                onClick={handleDownload} 
                className="bg-blue-600 hover:bg-blue-700 gap-2 px-6"
                disabled={isDownloading}
              >
                {isDownloading ? <Loader2 className="animate-spin" size={16} /> : <Download size={16} />}
                Download PDF (Sage Style)
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export const DashboardOverview = ({ role }: { role: Role }) => {
  const stats = [
    { label: 'Total Employees', value: '124', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Payroll (Oct)', value: 'R 1.2M', icon: Calculator, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pending Approvals', value: '3', icon: ShieldCheck, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Tax Liabilities', value: 'R 245K', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${stat.bg}`}>
                  <stat.icon className={stat.color} size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Recent Payroll Runs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { period: 'October 2024', date: '2024-10-25', amount: 'R 1,180,000', status: 'Completed' },
                { period: 'September 2024', date: '2024-09-25', amount: 'R 1,150,000', status: 'Completed' },
              ].map((run, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <div>
                      <p className="font-medium text-slate-800">{run.period}</p>
                      <p className="text-xs text-slate-500">Processed on {run.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">{run.amount}</p>
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">{run.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-24 flex flex-col gap-2 border-slate-200">
              <Plus size={20} className="text-blue-600" />
              <span>Add Employee</span>
            </Button>
            <Button variant="outline" className="h-24 flex flex-col gap-2 border-slate-200">
              <Calculator size={20} className="text-emerald-600" />
              <span>Run Payroll</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export const EmployeeDashboard = ({ employee }: { employee: Employee }) => {
  const [selectedPayslip, setSelectedPayslip] = useState<Payslip | null>(null);

  return (
    <div className="space-y-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center overflow-hidden border border-white/20 shadow-inner">
            {employee.avatar ? (
              <img src={employee.avatar} alt={employee.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-3xl font-bold">{employee.name[0]}</span>
            )}
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Welcome, {employee.name.split(' ')[0]}</h2>
            <p className="text-blue-100/80 font-medium">{employee.position} • {employee.department}</p>
            <div className="mt-2 flex gap-2">
               <Badge className="bg-white/20 hover:bg-white/30 text-white border-none">Active</Badge>
               <Badge className="bg-white/20 hover:bg-white/30 text-white border-none">Monthly</Badge>
            </div>
          </div>
        </div>
        <div className="text-center md:text-right bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
          <p className="text-blue-100/70 text-xs font-bold uppercase tracking-wider mb-1">Next Pay Day</p>
          <p className="text-5xl font-black">25 Oct</p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Payslip History</CardTitle>
                <CardDescription>View and download your official payslips</CardDescription>
              </div>
              <FileText className="text-slate-300" size={24} />
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {MOCK_PAYSLIPS.filter(p => p.employeeId === employee.id).map((ps) => (
                  <div 
                    key={ps.id} 
                    className="group flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all cursor-pointer shadow-sm hover:shadow"
                    onClick={() => setSelectedPayslip(ps)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{ps.period}</p>
                        <p className="text-xs text-slate-500 font-medium">Net: R {ps.netPay.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <span className="text-xs font-bold text-slate-400 group-hover:text-blue-600 transition-colors uppercase">View Slip</span>
                       <ChevronRight size={18} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Card className="border-none shadow-sm bg-slate-900 text-white">
           <CardHeader>
             <CardTitle className="text-blue-400">Pay Summary</CardTitle>
             <CardDescription className="text-slate-400">Annual projected earnings</CardDescription>
           </CardHeader>
           <CardContent className="space-y-6">
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold">Annual Gross</p>
                <p className="text-2xl font-bold">R {(employee.baseSalary * 12).toLocaleString()}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-500 uppercase font-bold">Tax Status</p>
                <p className="text-lg font-semibold text-emerald-400">Fully Compliant</p>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 border-none">Update Tax Info</Button>
           </CardContent>
        </Card>
      </div>
      <PayslipModal payslip={selectedPayslip} onClose={() => setSelectedPayslip(null)} />
    </div>
  );
};