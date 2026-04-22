import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { INITIAL_TAX_BRACKETS } from '../../services/payroll-engine';

export const TaxSettings = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">SARS Tax Brackets (2024/2025)</h2>
          <p className="text-slate-500">Configure progressive tax rates and primary rebates</p>
        </div>
        <Button variant="outline">Reset to Default</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Income Tax Brackets</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Taxable Income (Annual)</TableHead>
                  <TableHead>Base Amount</TableHead>
                  <TableHead>Rate (%)</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {INITIAL_TAX_BRACKETS.map((bracket) => (
                  <TableRow key={bracket.id}>
                    <TableCell className="font-medium">
                      {bracket.max 
                        ? `R ${bracket.min.toLocaleString()} – R ${bracket.max.toLocaleString()}` 
                        : `R ${bracket.min.toLocaleString()} and above`}
                    </TableCell>
                    <TableCell>R {bracket.baseAmount.toLocaleString()}</TableCell>
                    <TableCell>{(bracket.rate * 100).toFixed(0)}%</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Tax Rebates</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Primary Rebate (Annual)</label>
                <Input defaultValue="17235" className="bg-slate-50" />
              </div>
              <Button className="w-full bg-blue-600">Update Rebates</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};