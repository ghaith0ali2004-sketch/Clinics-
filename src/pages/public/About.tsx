export default function About() {
  return (
    <div className="py-16 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">من نحن</h1>
          <div className="w-24 h-1 bg-primary-500 mx-auto rounded-full mb-8"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://picsum.photos/seed/about/800/600"
              alt="About Us"
              className="rounded-2xl shadow-lg w-full object-cover h-[400px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">قصتنا</h2>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              تأسس مركزنا في عام 2015 بهدف تقديم أرقى خدمات العناية والتجميل للمرأة العصرية. نحن نؤمن بأن الجمال الحقيقي ينبع من الثقة بالنفس، ومهمتنا هي إبراز هذا الجمال من خلال خدماتنا المتميزة.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
              يضم فريقنا نخبة من الخبراء والمتخصصين في مجالات العناية بالبشرة، الشعر، والمكياج، الذين يحرصون دائماً على مواكبة أحدث الصيحات والتقنيات العالمية.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-primary-50 p-6 rounded-xl text-center">
                <h3 className="text-2xl font-bold text-primary-700 mb-2">رؤيتنا</h3>
                <p className="text-gray-700 text-sm">أن نكون الوجهة الأولى للعناية والتجميل في المنطقة.</p>
              </div>
              <div className="bg-primary-50 p-6 rounded-xl text-center">
                <h3 className="text-2xl font-bold text-primary-700 mb-2">رسالتنا</h3>
                <p className="text-gray-700 text-sm">تقديم خدمات عالية الجودة تلبي تطلعات عملائنا وتفوق توقعاتهم.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
