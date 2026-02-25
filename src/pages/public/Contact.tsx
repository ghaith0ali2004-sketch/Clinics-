import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-16 bg-gray-50 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">تواصل معنا</h1>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            نحن هنا للإجابة على جميع استفساراتك وتلبية احتياجاتك. لا تترددي في التواصل معنا.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm flex items-start gap-6">
              <div className="bg-primary-50 p-4 rounded-full">
                <MapPin className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">العنوان</h3>
                <p className="text-gray-600 leading-relaxed">
                  سوريا، دمشق<br />
                  شارع الحمراء، بناء رقم 15، الطابق الأول
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm flex items-start gap-6">
              <div className="bg-primary-50 p-4 rounded-full">
                <Phone className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">رقم الهاتف</h3>
                <p className="text-gray-600 text-lg" dir="ltr">+963 11 123 4567</p>
                <p className="text-gray-600 text-lg" dir="ltr">+963 999 123 456</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm flex items-start gap-6">
              <div className="bg-primary-50 p-4 rounded-full">
                <Mail className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">البريد الإلكتروني</h3>
                <p className="text-gray-600 text-lg">info@beautycenter.com</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm flex items-start gap-6">
              <div className="bg-primary-50 p-4 rounded-full">
                <Clock className="h-8 w-8 text-primary-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">أوقات العمل</h3>
                <p className="text-gray-600">السبت - الخميس: 10:00 صباحاً - 10:00 مساءً</p>
                <p className="text-gray-600">الجمعة: 2:00 ظهراً - 10:00 مساءً</p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-sm h-[600px] flex items-center justify-center relative">
            <div className="absolute inset-0 bg-black/5 flex items-center justify-center">
              <p className="text-gray-500 font-medium text-lg">خريطة الموقع (Google Maps)</p>
            </div>
            <img
              src="https://picsum.photos/seed/map/800/600"
              alt="Map"
              className="w-full h-full object-cover opacity-50 grayscale"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
