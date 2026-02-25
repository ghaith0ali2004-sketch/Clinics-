import { Outlet, Link } from 'react-router-dom';
import { Scissors, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function PublicLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الخدمات', path: '/services' },
    { name: 'فريق العمل', path: '/team' },
    { name: 'معرض الصور', path: '/gallery' },
    { name: 'من نحن', path: '/about' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center gap-2 text-primary-600">
                <Scissors className="h-8 w-8" />
                <span className="font-bold text-xl tracking-tight">مركز التجميل</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 space-x-reverse">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-gray-600 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center">
              <Link
                to="/booking"
                className="bg-primary-600 text-white px-6 py-2 rounded-full font-medium hover:bg-primary-700 transition-colors shadow-sm"
              >
                احجز موعدك
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 hover:text-primary-600 focus:outline-none"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary-600 hover:bg-primary-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/booking"
                className="block w-full text-center mt-4 bg-primary-600 text-white px-6 py-3 rounded-md font-medium hover:bg-primary-700"
                onClick={() => setIsMenuOpen(false)}
              >
                احجز موعدك الآن
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 text-white mb-4">
                <Scissors className="h-6 w-6" />
                <span className="font-bold text-lg">مركز التجميل</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                نقدم أفضل خدمات العناية والتجميل بأيدي خبراء متخصصين. هدفنا إبراز جمالك الطبيعي وتوفير تجربة استرخاء متكاملة.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/services" className="hover:text-white transition-colors">الخدمات</Link></li>
                <li><Link to="/team" className="hover:text-white transition-colors">فريق العمل</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">معرض الصور</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">تواصل معنا</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">أوقات العمل</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>السبت - الخميس: 10:00 صباحاً - 10:00 مساءً</li>
                <li>الجمعة: 2:00 ظهراً - 10:00 مساءً</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} مركز التجميل. جميع الحقوق محفوظة.
          </div>
        </div>
      </footer>
    </div>
  );
}
