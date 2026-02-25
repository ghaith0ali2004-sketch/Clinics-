import { Link } from 'react-router-dom';
import { Scissors, Star, Clock, MapPin, Phone } from 'lucide-react';

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/beauty/1920/1080?blur=2"
            alt="Beauty Salon"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            تألقي بجمالك الطبيعي
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-300 max-w-3xl mx-auto leading-relaxed">
            نقدم لكِ أفضل خدمات العناية والتجميل بأيدي خبراء متخصصين في أجواء من الراحة والاسترخاء.
          </p>
          <Link
            to="/booking"
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            احجزي موعدك الآن
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">لماذا تختارين مركزنا؟</h2>
            <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-primary-50 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                <Star className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">خبراء متخصصون</h3>
              <p className="text-gray-600 leading-relaxed">فريقنا يضم أفضل الخبراء في مجال العناية بالبشرة والشعر والتجميل.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-50 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                <Scissors className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">أحدث التقنيات</h3>
              <p className="text-gray-600 leading-relaxed">نستخدم أحدث الأجهزة والمستحضرات العالمية لضمان أفضل النتائج.</p>
            </div>
            <div className="text-center">
              <div className="bg-primary-50 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                <Clock className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="text-xl font-bold mb-3">مواعيد مرنة</h3>
              <p className="text-gray-600 leading-relaxed">نظام حجز إلكتروني سهل وسريع يتيح لكِ اختيار الوقت المناسب لكِ.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">أبرز خدماتنا</h2>
              <div className="w-24 h-1 bg-primary-500 rounded-full"></div>
            </div>
            <Link to="/services" className="text-primary-600 font-medium hover:text-primary-700 hidden md:block">
              عرض كل الخدمات &larr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service Card 1 */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <img src="https://picsum.photos/seed/hair/600/400" alt="Hair Care" className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">العناية بالشعر</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">قص، تسريح، صبغات، وعلاجات متقدمة لتغذية وتقوية الشعر.</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary-600 font-bold">تبدأ من 50,000 ل.س</span>
                  <Link to="/booking" className="text-sm bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full font-medium transition-colors">احجزي</Link>
                </div>
              </div>
            </div>
            {/* Service Card 2 */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <img src="https://picsum.photos/seed/skin/600/400" alt="Skin Care" className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">العناية بالبشرة</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">تنظيف عميق، تقشير، وماسكات نضارة لإشراقة تدوم طويلاً.</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary-600 font-bold">تبدأ من 75,000 ل.س</span>
                  <Link to="/booking" className="text-sm bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full font-medium transition-colors">احجزي</Link>
                </div>
              </div>
            </div>
            {/* Service Card 3 */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <img src="https://picsum.photos/seed/makeup/600/400" alt="Makeup" className="w-full h-48 object-cover" referrerPolicy="no-referrer" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">مكياج احترافي</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">مكياج سهرات وعرايس بأحدث الصيحات وأجود الماركات العالمية.</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary-600 font-bold">تبدأ من 100,000 ل.س</span>
                  <Link to="/booking" className="text-sm bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full font-medium transition-colors">احجزي</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link to="/services" className="text-primary-600 font-medium hover:text-primary-700">
              عرض كل الخدمات &larr;
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">+5000</div>
              <div className="text-primary-100">عميلة سعيدة</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">+10</div>
              <div className="text-primary-100">سنوات خبرة</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">+20</div>
              <div className="text-primary-100">خبيرة تجميل</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">+50</div>
              <div className="text-primary-100">خدمة متنوعة</div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating CTA */}
      <Link
        to="/booking"
        className="fixed bottom-8 left-8 bg-primary-600 text-white p-4 rounded-full shadow-2xl hover:bg-primary-700 hover:scale-110 transition-all z-50 flex items-center justify-center"
        aria-label="احجز موعد"
      >
        <CalendarIcon className="h-6 w-6" />
      </Link>
    </div>
  );
}

function CalendarIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  );
}
