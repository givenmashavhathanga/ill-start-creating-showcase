import { useState } from 'react';
import { 
  Wallet, 
  ShieldCheck, 
  Users, 
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster, toast } from 'sonner';
import { 
  Card, CardContent, CardHeader, CardTitle, CardDescription 
} from './components/ui/card';
import { Button } from './components/ui/button';
import { User, Role } from './types';
import { Sidebar, Header } from './components/Layout';
import { DashboardOverview, EmployeeDashboard } from './features/dashboard/DashboardPage';
import { EmployeeManagement } from './features/employees/EmployeePage';
import { PayrollRun } from './features/payroll/PayrollRunPage';
import { TaxSettings } from './features/tax/TaxSettingsPage';
import { MOCK_EMPLOYEES } from './services/payroll-engine';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLoginLoading, setIsLoginLoading] = useState(false);

  const handleLogin = (role: Role) => {
    setIsLoginLoading(true);
    setTimeout(() => {
      const mockUser: User = {
        id: role === 'EMPLOYEE' ? '1' : 'admin-01',
        name: role === 'EMPLOYEE' ? 'Thabo Mbeki' : 'Admin User',
        email: role === 'EMPLOYEE' ? 'thabo@company.com' : 'admin@payroll.co.za',
        role: role,
        avatar: role === 'EMPLOYEE' ? 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/6a5ff433-be57-42f2-9233-c1147aa7baf8/employee-1-4984d32e-1776868703748.webp' : undefined
      };
      setUser(mockUser);
      setIsLoginLoading(false);
      toast.success(`Logged in as ${role}`);
    }, 800);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
    toast.info('Logged out successfully');
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Toaster position="top-center" richColors />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
              <Wallet className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">ZAPayroll</h1>
            <p className="text-slate-500 mt-2">South Africa's #1 Secure Payroll System</p>
          </div>

          <Card className="border-none shadow-2xl overflow-hidden">
            <CardHeader className="bg-slate-900 text-white pb-8">
              <CardTitle>Sign In</CardTitle>
              <CardDescription className="text-slate-400">Choose your portal access</CardDescription>
            </CardHeader>
            <CardContent className="pt-8 space-y-4">
              <div className="grid grid-cols-1 gap-3">
                <Button 
                  onClick={() => handleLogin('ADMIN')} 
                  className="h-14 bg-slate-900 hover:bg-slate-800 text-white justify-start px-6 gap-4"
                  disabled={isLoginLoading}
                >
                  <ShieldCheck size={20} />
                  <div className="text-left">
                    <p className="font-bold">Admin Portal</p>
                    <p className="text-xs text-slate-400">Full system management</p>
                  </div>
                </Button>
                <Button 
                  onClick={() => handleLogin('MANAGER')} 
                  variant="outline"
                  className="h-14 border-slate-200 hover:bg-slate-50 justify-start px-6 gap-4"
                  disabled={isLoginLoading}
                >
                  <Users size={20} className="text-blue-600" />
                  <div className="text-left">
                    <p className="font-bold">Manager/HR Portal</p>
                    <p className="text-xs text-slate-500">Employee & payroll cycles</p>
                  </div>
                </Button>
                <Button 
                  onClick={() => handleLogin('EMPLOYEE')} 
                  variant="outline"
                  className="h-14 border-slate-200 hover:bg-slate-50 justify-start px-6 gap-4"
                  disabled={isLoginLoading}
                >
                  <FileText size={20} className="text-emerald-600" />
                  <div className="text-left">
                    <p className="font-bold">Employee Portal</p>
                    <p className="text-xs text-slate-500">View profile & payslips</p>
                  </div>
                </Button>
              </div>
              
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t"></span></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-slate-500">Demo Credentials</span></div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return user.role === 'EMPLOYEE' 
          ? <EmployeeDashboard employee={MOCK_EMPLOYEES[0]} /> 
          : <DashboardOverview role={user.role} />;
      case 'employees':
        return <EmployeeManagement />;
      case 'payroll':
        return <PayrollRun />;
      case 'payslips':
        return <EmployeeDashboard employee={MOCK_EMPLOYEES[0]} />;
      case 'tax-config':
        return <TaxSettings />;
      default:
        return <DashboardOverview role={user.role} />;
    }
  };

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Overview';
      case 'employees': return 'Employee Management';
      case 'payroll': return 'Payroll Processing';
      case 'tax-config': return 'Tax & Contribution Settings';
      case 'payslips': return 'My Earnings';
      default: return 'Overview';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Toaster position="top-right" richColors />
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        role={user.role} 
        onLogout={handleLogout}
      />
      <Header title={getPageTitle()} user={user} />
      
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <style>{`
        @media print {
          .no-print, header, nav, .sidebar { display: none !important; }
          main { padding: 0 !important; margin: 0 !important; }
        }
      `}</style>
    </div>
  );
}