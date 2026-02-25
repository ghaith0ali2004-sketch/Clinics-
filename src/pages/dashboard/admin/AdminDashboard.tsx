import { useState, useEffect } from 'react';
import { Users, Calendar, DollarSign, TrendingUp } from 'lucide-react';
import { supabase } from '../../../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalBookings: 0,
    totalCustomers: 0,
    revenue: 0,
    pendingBookings: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        // In a real app, you'd fetch actual aggregated data here
        // For demo, we'll just set some mock data or fetch counts
        const { count: bookingsCount } = await supabase
          .from('bookings')
          .select('*', { count: 'exact', head: true });

        const { count: customersCount } = await supabase
          .from('customers')
          .select('*', { count: 'exact', head: true });

        const { count: pendingCount } = await supabase
          .from('bookings')
          .select('*', { count: 'exact', head: true })
          .eq('status', 'pending');

        setStats({
          totalBookings: bookingsCount || 0,
          totalCustomers: customersCount || 0,
          revenue: 1500000, // Mock revenue
          pendingBookings: pendingCount || 0
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  if (loading) {
    return <div className="p-8 text-center">جاري تحميل البيانات...</div>;
  }

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">لوحة تحكم المدير</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('ar-SY', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-50 p-4 rounded-xl">
            <Calendar className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">إجمالي الحجوزات</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalBookings}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-50 p-4 rounded-xl">
            <Users className="h-8 w-8 text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">إجمالي العملاء</p>
            <p className="text-2xl font-bold text-gray-900">{stats.totalCustomers}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-purple-50 p-4 rounded-xl">
            <DollarSign className="h-8 w-8 text-purple-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">الإيرادات (هذا الشهر)</p>
            <p className="text-2xl font-bold text-gray-900">{stats.revenue.toLocaleString()} ل.س</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-orange-50 p-4 rounded-xl">
            <TrendingUp className="h-8 w-8 text-orange-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">حجوزات قيد الانتظار</p>
            <p className="text-2xl font-bold text-gray-900">{stats.pendingBookings}</p>
          </div>
        </div>
      </div>

      {/* Recent Bookings Placeholder */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">أحدث الحجوزات</h2>
          <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">عرض الكل</button>
        </div>
        <div className="p-6 text-center text-gray-500">
          <p>سيتم عرض قائمة الحجوزات الأخيرة هنا.</p>
          <p className="text-sm mt-2">يمكنك إدارة الحجوزات من قسم "الحجوزات" في القائمة الجانبية.</p>
        </div>
      </div>
    </div>
  );
}
