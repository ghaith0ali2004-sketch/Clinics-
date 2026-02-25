import { Outlet, Link, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Calendar, Users, Settings, Scissors } from 'lucide-react';
import { supabase } from '../../lib/supabase';

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white shadow-md flex-shrink-0 z-10">
        <div className="h-16 flex items-center px-6 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2 text-primary-600">
            <Scissors className="h-6 w-6" />
            <span className="font-bold text-lg tracking-tight">لوحة التحكم</span>
          </Link>
        </div>
        <nav className="p-4 space-y-1">
          <Link to="/dashboard/admin" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-primary-50 hover:text-primary-600 transition-colors">
            <LayoutDashboard className="h-5 w-5" />
            الرئيسية
          </Link>
          <Link to="/dashboard/admin/bookings" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-primary-50 hover:text-primary-600 transition-colors">
            <Calendar className="h-5 w-5" />
            الحجوزات
          </Link>
          <Link to="/dashboard/admin/employees" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-primary-50 hover:text-primary-600 transition-colors">
            <Users className="h-5 w-5" />
            الموظفين
          </Link>
          <Link to="/dashboard/admin/customers" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-primary-50 hover:text-primary-600 transition-colors">
            <Users className="h-5 w-5" />
            العملاء
          </Link>
          <Link to="/dashboard/admin/services" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-primary-50 hover:text-primary-600 transition-colors">
            <Scissors className="h-5 w-5" />
            الخدمات
          </Link>
          <Link to="/dashboard/admin/settings" className="flex items-center gap-3 px-3 py-2 text-gray-700 rounded-md hover:bg-primary-50 hover:text-primary-600 transition-colors">
            <Settings className="h-5 w-5" />
            الإعدادات
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-100 mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full text-red-600 rounded-md hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-5 w-5" />
            تسجيل الخروج
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
