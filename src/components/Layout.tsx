import React from 'react';
import { 
  Users, 
  LayoutDashboard, 
  Settings, 
  FileText, 
  Calculator, 
  LogOut, 
  Wallet,
  Bell
} from 'lucide-react';
import { User, Role } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (t: string) => void;
  role: Role;
  onLogout: () => void;
}

export const Sidebar = ({ activeTab, setActiveTab, role, onLogout }: SidebarProps) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'MANAGER', 'EMPLOYEE'] },
    { id: 'employees', label: 'Employees', icon: Users, roles: ['ADMIN', 'MANAGER'] },
    { id: 'payroll', label: 'Payroll Run', icon: Calculator, roles: ['ADMIN', 'MANAGER'] },
    { id: 'payslips', label: 'My Payslips', icon: FileText, roles: ['EMPLOYEE'] },
    { id: 'history', label: 'History', icon: FileText, roles: ['ADMIN', 'MANAGER'] },
    { id: 'tax-config', label: 'Tax Settings', icon: Settings, roles: ['ADMIN'] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 bg-slate-900 text-slate-100 flex flex-col h-screen fixed left-0 top-0 z-20 transition-all duration-300">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
          <Wallet className="text-white" size={24} />
        </div>
        <span className="font-bold text-xl tracking-tight">ZAPayroll</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {filteredItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export const Header = ({ title, user }: { title: string, user: User }) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 fixed top-0 right-0 left-64 z-10">
      <h1 className="text-xl font-semibold text-slate-800">{title}</h1>
      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900">{user.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-slate-500 font-bold">{user.name[0]}</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};