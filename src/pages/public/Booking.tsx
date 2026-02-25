import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { supabase } from '../../lib/supabase';
import { useSearchParams } from 'react-router-dom';
import { format, addDays, startOfToday, isSameDay } from 'date-fns';
import { Calendar as CalendarIcon, Clock, User, Phone, Mail, FileText, CheckCircle2 } from 'lucide-react';

const bookingSchema = z.object({
  fullName: z.string().min(3, 'الاسم يجب أن يكون 3 أحرف على الأقل'),
  phone: z.string().min(10, 'رقم الهاتف غير صالح'),
  email: z.string().email('البريد الإلكتروني غير صالح').optional().or(z.literal('')),
  serviceId: z.string().min(1, 'الرجاء اختيار الخدمة'),
  date: z.date({ required_error: 'الرجاء اختيار التاريخ' }),
  time: z.string().min(1, 'الرجاء اختيار الوقت'),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [searchParams] = useSearchParams();
  const preselectedServiceId = searchParams.get('service');

  const [services, setServices] = useState<any[]>([]);
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [timeSlots, setTimeSlots] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceId: preselectedServiceId || '',
    },
  });

  const selectedServiceId = watch('serviceId');
  const selectedService = services.find(s => s.id === selectedServiceId);

  useEffect(() => {
    async function fetchData() {
      try {
        const [servicesRes, slotsRes] = await Promise.all([
          supabase.from('services').select('*').eq('is_active', true).eq('show_on_website', true),
          supabase.from('available_slots').select('*').eq('is_active', true)
        ]);

        if (servicesRes.error) throw servicesRes.error;
        if (slotsRes.error) throw slotsRes.error;

        setServices(servicesRes.data || []);
        setAvailableSlots(slotsRes.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Generate available dates (next 30 days)
  const today = startOfToday();
  const availableDates = Array.from({ length: 30 }, (_, i) => addDays(today, i));

  // Generate time slots based on selected date
  useEffect(() => {
    if (!selectedDate) {
      setTimeSlots([]);
      return;
    }

    const dayOfWeek = selectedDate.getDay();
    const daySlots = availableSlots.filter(s => s.day_of_week === dayOfWeek);

    if (daySlots.length === 0) {
      setTimeSlots([]);
      return;
    }

    // Simple slot generation for demo purposes
    // In a real app, you'd check existing bookings to remove booked slots
    const generatedSlots: string[] = [];
    daySlots.forEach(slot => {
      let current = new Date(`2000-01-01T${slot.start_time}`);
      const end = new Date(`2000-01-01T${slot.end_time}`);
      
      while (current < end) {
        generatedSlots.push(format(current, 'HH:mm'));
        current = new Date(current.getTime() + slot.slot_duration * 60000);
      }
    });

    setTimeSlots(generatedSlots);
  }, [selectedDate, availableSlots]);

  const onSubmit = async (data: BookingFormValues) => {
    setSubmitting(true);
    try {
      // 1. Find or create customer
      let customerId;
      const { data: existingCustomers, error: searchError } = await supabase
        .from('customers')
        .select('id')
        .eq('phone', data.phone);

      if (searchError) throw searchError;

      if (existingCustomers && existingCustomers.length > 0) {
        customerId = existingCustomers[0].id;
      } else {
        const { data: newCustomer, error: createError } = await supabase
          .from('customers')
          .insert({
            full_name: data.fullName,
            phone: data.phone,
            email: data.email || null,
          })
          .select('id')
          .single();

        if (createError) throw createError;
        customerId = newCustomer.id;
      }

      // 2. Create booking
      const { error: bookingError } = await supabase
        .from('bookings')
        .insert({
          customer_id: customerId,
          service_id: data.serviceId,
          booking_date: format(data.date, 'yyyy-MM-dd'),
          booking_time: data.time,
          status: 'pending',
          price_at_booking: selectedService?.price || 0,
          notes: data.notes || null,
          source: 'website'
        });

      if (bookingError) throw bookingError;

      setSuccess(true);
    } catch (error) {
      console.error('Error submitting booking:', error);
      alert('حدث خطأ أثناء الحجز. يرجى المحاولة مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 py-20 flex items-center justify-center px-4 font-sans">
        <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">تم الحجز بنجاح!</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            شكراً لكِ. تم تسجيل طلب الحجز الخاص بكِ. سنتواصل معكِ قريباً لتأكيد الموعد.
          </p>
          <button
            onClick={() => window.location.href = '/'}
            className="w-full bg-primary-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-primary-700 transition-colors"
          >
            العودة للرئيسية
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-16 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">احجزي موعدك</h1>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600">اختاري الخدمة والوقت المناسب لكِ وسنقوم بتأكيد حجزك.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Form Section */}
            <div className="lg:col-span-2 p-8 lg:p-12">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                
                {/* Personal Info */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <User className="h-5 w-5 text-primary-500" />
                    المعلومات الشخصية
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل *</label>
                      <input
                        {...register('fullName')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
                        placeholder="الاسم الكامل"
                      />
                      {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف *</label>
                      <input
                        {...register('phone')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-left"
                        placeholder="09XXXXXXXX"
                        dir="ltr"
                      />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني (اختياري)</label>
                      <input
                        {...register('email')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none text-left"
                        placeholder="email@example.com"
                        dir="ltr"
                      />
                      {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <CalendarIcon className="h-5 w-5 text-primary-500" />
                    تفاصيل الحجز
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">الخدمة المطلوبة *</label>
                      <select
                        {...register('serviceId')}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none bg-white"
                      >
                        <option value="">اختاري الخدمة</option>
                        {services.map(service => (
                          <option key={service.id} value={service.id}>
                            {service.name} - {service.price.toLocaleString()} ل.س
                          </option>
                        ))}
                      </select>
                      {errors.serviceId && <p className="text-red-500 text-xs mt-1">{errors.serviceId.message}</p>}
                    </div>

                    {/* Date Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">تاريخ الموعد *</label>
                      <div className="flex overflow-x-auto pb-4 gap-3 snap-x">
                        {availableDates.map(date => {
                          const isSelected = selectedDate && isSameDay(date, selectedDate);
                          return (
                            <button
                              key={date.toISOString()}
                              type="button"
                              onClick={() => {
                                setSelectedDate(date);
                                setValue('date', date, { shouldValidate: true });
                                setValue('time', ''); // Reset time when date changes
                              }}
                              className={`snap-center flex-shrink-0 w-20 h-24 rounded-2xl border flex flex-col items-center justify-center transition-all ${
                                isSelected
                                  ? 'bg-primary-600 border-primary-600 text-white shadow-md'
                                  : 'bg-white border-gray-200 text-gray-600 hover:border-primary-300 hover:bg-primary-50'
                              }`}
                            >
                              <span className="text-xs font-medium mb-1">{format(date, 'EEE')}</span>
                              <span className="text-2xl font-bold">{format(date, 'd')}</span>
                              <span className="text-xs">{format(date, 'MMM')}</span>
                            </button>
                          );
                        })}
                      </div>
                      {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                    </div>

                    {/* Time Selection */}
                    {selectedDate && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">وقت الموعد *</label>
                        {timeSlots.length > 0 ? (
                          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                            {timeSlots.map(time => {
                              const isSelected = watch('time') === time;
                              return (
                                <button
                                  key={time}
                                  type="button"
                                  onClick={() => setValue('time', time, { shouldValidate: true })}
                                  className={`py-3 rounded-xl border text-sm font-bold transition-all ${
                                    isSelected
                                      ? 'bg-primary-600 border-primary-600 text-white shadow-md'
                                      : 'bg-white border-gray-200 text-gray-700 hover:border-primary-300 hover:bg-primary-50'
                                  }`}
                                >
                                  {time}
                                </button>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="p-4 bg-yellow-50 text-yellow-800 rounded-xl text-sm border border-yellow-100">
                            عذراً، لا توجد أوقات متاحة في هذا اليوم. يرجى اختيار يوم آخر.
                          </div>
                        )}
                        {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">ملاحظات إضافية (اختياري)</label>
                      <textarea
                        {...register('notes')}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none resize-none"
                        placeholder="أي ملاحظات أو طلبات خاصة..."
                      ></textarea>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-gray-900 text-white font-bold py-4 px-8 rounded-xl hover:bg-black transition-colors shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg"
                >
                  {submitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                      جاري الحجز...
                    </>
                  ) : (
                    'تأكيد الحجز'
                  )}
                </button>
              </form>
            </div>

            {/* Summary Section */}
            <div className="bg-gray-900 text-white p-8 lg:p-12 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-8 text-primary-400">ملخص الحجز</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gray-800 p-3 rounded-xl">
                      <Scissors className="h-6 w-6 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">الخدمة</p>
                      <p className="font-bold text-lg">{selectedService ? selectedService.name : 'لم يتم الاختيار'}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-gray-800 p-3 rounded-xl">
                      <CalendarIcon className="h-6 w-6 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">التاريخ</p>
                      <p className="font-bold text-lg">
                        {selectedDate ? format(selectedDate, 'yyyy/MM/dd') : 'لم يتم الاختيار'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-gray-800 p-3 rounded-xl">
                      <Clock className="h-6 w-6 text-primary-400" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 mb-1">الوقت</p>
                      <p className="font-bold text-lg">{watch('time') || 'لم يتم الاختيار'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-800">
                <div className="flex justify-between items-end">
                  <p className="text-gray-400">التكلفة التقديرية</p>
                  <p className="text-3xl font-bold text-white">
                    {selectedService ? selectedService.price.toLocaleString() : '0'} <span className="text-lg text-primary-400">ل.س</span>
                  </p>
                </div>
                <p className="text-xs text-gray-500 mt-4 text-center">
                  * قد تختلف التكلفة النهائية بناءً على متطلبات إضافية أثناء الجلسة.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
