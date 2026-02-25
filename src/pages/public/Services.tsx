import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { Link } from 'react-router-dom';
import { Clock, Tag } from 'lucide-react';

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('الكل');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchServices() {
      try {
        const { data, error } = await supabase
          .from('services')
          .select('*')
          .eq('is_active', true)
          .eq('show_on_website', true)
          .order('category', { ascending: true });

        if (error) throw error;

        if (data) {
          setServices(data);
          const uniqueCategories = Array.from(new Set(data.map(s => s.category).filter(Boolean)));
          setCategories(['الكل', ...uniqueCategories]);
        }
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchServices();
  }, []);

  const filteredServices = activeCategory === 'الكل'
    ? services
    : services.filter(s => s.category === activeCategory);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50 min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">خدماتنا</h1>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            نقدم مجموعة واسعة من خدمات العناية والتجميل لتلبية كافة احتياجاتك.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map(service => (
            <div key={service.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow p-6 flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                <span className="bg-primary-50 text-primary-700 text-xs font-bold px-3 py-1 rounded-full">
                  {service.category}
                </span>
              </div>
              
              <p className="text-gray-600 mb-6 flex-grow">
                {service.description || 'لا يوجد وصف متاح لهذه الخدمة.'}
              </p>
              
              <div className="flex flex-col gap-3 mb-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary-500" />
                  <span>المدة: {service.duration_minutes} دقيقة</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4 text-primary-500" />
                  <span className="font-bold text-gray-900 text-lg">{service.price.toLocaleString()} ل.س</span>
                </div>
              </div>
              
              <Link
                to={`/booking?service=${service.id}`}
                className="w-full text-center bg-gray-50 hover:bg-primary-50 text-primary-600 font-medium py-3 rounded-xl transition-colors border border-gray-100 hover:border-primary-200"
              >
                احجزي هذه الخدمة
              </Link>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            لا توجد خدمات متاحة في هذا التصنيف حالياً.
          </div>
        )}
      </div>
    </div>
  );
}
