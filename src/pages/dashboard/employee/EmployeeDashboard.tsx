import { useState, useEffect } from 'react';
import { Calendar, User, Clock } from 'lucide-react';
import { supabase } from '../../../lib/supabase';

export default function EmployeeDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMyBookings() {
      try {
        // In a real app, you'd fetch bookings assigned to the logged-in employee
        // For demo, we'll just fetch some bookings
        const { data, error } = await supabase
          .from('bookings')
          .select(`
            *,
            customers (full_name, phone),
            services (name, duration_minutes)
          `)
          .order('booking_date', { ascending: true })
          .limit(10);

        if (error) throw error;
        setBookings(data || []);
      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchMyBookings();
  }, []);

  if (loading) {
    return <div className="p-8 text-center">جاري تحميل البيانات...</div>;
  }

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">لوحة تحكم الموظف</h1>
        <div className="text-sm text-gray-500">
          {new Date().toLocaleDateString('ar-SY', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary-500" />
            مواعيدي القادمة
          </h2>
        </div>
        
        {bookings.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {bookings.map((booking) => (
              <div key={booking.id} className="p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-start gap-4">
                  <div className="bg-primary-50 p-3 rounded-xl text-center min-w-[80px]">
                    <div className="text-sm font-bold text-primary-700">{booking.booking_time.substring(0, 5)}</div>
                    <div className="text-xs text-primary-600 mt-1">{booking.booking_date}</div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      {booking.customers?.full_name || 'عميل غير معروف'}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">{booking.services?.name || 'خدمة غير محددة'}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {booking.services?.duration_minutes || 30} دقيقة
                      </span>
                      <span className={`px-2 py-1 rounded-full font-medium ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                        booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {booking.status === 'confirmed' ? 'مؤكد' :
                         booking.status === 'pending' ? 'قيد الانتظار' :
                         booking.status === 'completed' ? 'مكتمل' : booking.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                  <button className="flex-1 sm:flex-none bg-green-50 text-green-700 hover:bg-green-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    إكمال
                  </button>
                  <button className="flex-1 sm:flex-none bg-gray-100 text-gray-700 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                    لم يحضر
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-gray-500">
            <Calendar className="h-12 w-12 mx-auto text-gray-300 mb-4" />
            <p>لا توجد مواعيد قادمة مخصصة لك حالياً.</p>
          </div>
        )}
      </div>
    </div>
  );
}
