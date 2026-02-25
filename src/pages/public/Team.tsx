import { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';

export default function Team() {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTeam() {
      try {
        const { data, error } = await supabase
          .from('employees')
          .select('*')
          .eq('is_active', true)
          .eq('show_on_website', true)
          .order('full_name');

        if (error) throw error;
        setTeam(data || []);
      } catch (error) {
        console.error('Error fetching team:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchTeam();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-white min-h-screen font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">فريق العمل</h1>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            تعرفي على نخبة من الخبراء والمتخصصين الذين يكرسون جهودهم لإبراز جمالك.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map(member => (
            <div key={member.id} className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200">
                <img
                  src={member.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.full_name)}&background=random&size=256`}
                  alt={member.full_name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{member.full_name}</h3>
                <p className="text-primary-600 font-medium text-sm mb-4">{member.specialization || 'خبيرة تجميل'}</p>
                <p className="text-gray-600 text-sm line-clamp-3">
                  {member.bio || 'تتمتع بخبرة واسعة في مجال العناية والتجميل وتقديم أفضل الخدمات للعملاء.'}
                </p>
              </div>
            </div>
          ))}
        </div>

        {team.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            جاري تحديث بيانات فريق العمل...
          </div>
        )}
      </div>
    </div>
  );
}
