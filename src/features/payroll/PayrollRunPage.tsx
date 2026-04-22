import React, { useState } from 'react';
import { toast } from 'sonner';
import { Download, Calculator, Loader2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { MOCK_EMPLOYEES, calculatePayroll, INITIAL_TAX_BRACKETS } from '../../services/payroll-engine';
import { downloadPayslipPDF } from '../../services/pdf-service';
import { Payslip } from '../../types';

export const PayrollRun = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleProcess = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsDone(true);
      toast.success('Payroll processed successfully for October 2024');
    }, 2000);
  };

  const handleDownload = async (emp: any) => {
    setDownloadingId(emp.id);
    const calcs = calculatePayroll(emp.baseSalary, INITIAL_TAX_BRACKETS);
    
    const payslip: Payslip = {
      id: `p-${emp.id}-${Date.now()}`,
      employeeId: emp.id,
      employeeName: emp.name,
      period: 'October 2024',
      grossPay: emp.baseSalary,
      paye: calcs.paye,
      uif: calcs.uif,
      totalDeductions: calcs.totalDeductions,
      netPay: calcs.netPay,
      dateGenerated: new Date().toISOString().split('T')[0]
    };

    try {
      await downloadPayslipPDF(payslip, emp);
      toast.success(`Payslip for ${emp.name} downloaded`);
    } catch (err) {
      toast.error('Failed to generate PDF');
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">October 2024 Payroll Run</h2>
          <p className="text-slate-500">Confirm earnings and deductions for the current period</p>
        </div>
        <div className="flex gap-3">
          <Badge variant="outline" className="px-4 py-2 border-slate-200 bg-white font-medium">
            Period: 01 Oct - 31 Oct
          </Badge>
          {!isDone ? (
            <Button 
              className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-500/20 px-8"
              disabled={isProcessing}
              onClick={handleProcess}
            >
              {isProcessing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <Calculator className="mr-2 h-4 w-4" />
                  Run Payroll
                </>
              )}
            </Button>
          ) : (
            <Badge className="bg-emerald-500 text-white px-4 py-2 flex items-center gap-2">
              <CheckCircle2 size={16} />
              Processed
            </Badge>
          )}
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden">
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-slate-50">
              <TableRow>
                <TableHead className="w-12 px-6">
                  <input type="checkbox" className="rounded border-slate-300" />
                </TableHead>
                <TableHead className="font-bold">Employee</TableHead>
                <TableHead className="font-bold">Gross Salary</TableHead>
                <TableHead className="font-bold">PAYE Tax</TableHead>
                <TableHead className="font-bold">UIF</TableHead>
                <TableHead className="text-right font-bold">Net Pay</TableHead>
                <TableHead className="text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_EMPLOYEES.map((emp) => {
                const calcs = calculatePayroll(emp.baseSalary, INITIAL_TAX_BRACKETS);
                return (
                  <TableRow key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                    <TableCell className="px-6">
                      <input type="checkbox" className="rounded border-slate-300" />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shadow-sm">
                          {emp.name[0]}
                        </div>
                        <div>
                           <p className="font-bold text-slate-900 leading-none">{emp.name}</p>
                           <p className="text-xs text-slate-500 mt-1">{emp.position}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">R {emp.baseSalary.toLocaleString()}</TableCell>
                    <TableCell className="text-red-500 font-medium">-R {calcs.paye.toFixed(2)}</TableCell>
                    <TableCell className="text-red-500 font-medium">-R {calcs.uif.toFixed(2)}</TableCell>
                    <TableCell className="text-right font-black text-slate-900">
                      R {calcs.netPay.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <div className="flex justify-end gap-2">
                        {isDone && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-9 border-slate-200 hover:bg-blue-50 hover:text-blue-600 gap-2"
                            disabled={downloadingId === emp.id}
                            onClick={() => handleDownload(emp)}
                          >
                            {downloadingId === emp.id ? <Loader2 className="animate-spin" size={14} /> : <Download size={14} />}
                            Slip
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-9 text-slate-400 hover:text-slate-900">Adjust</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {isDone && (
        <div className="flex justify-center">
          <p className="text-slate-400 text-sm flex items-center gap-2 italic">
             All payslips have been generated and are ready for distribution.
          </p>
        </div>
      )}
    </div>
  );
};