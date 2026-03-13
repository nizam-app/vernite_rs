import { Building2, Compass, ExternalLink, Calendar, Users } from 'lucide-react';

export function Affiliates() {
  const affiliates = [
    {
      icon: Building2,
      name: 'Thornton Managed Solutions',
      description: 'Comprehensive property management and maintenance solutions',
      link: 'https://thorntonmanaged.com/#home',
    },
    {
      icon: Compass,
      name: 'Ambitions Journey Coaching',
      description: 'Professional coaching services for your personal and business growth',
      link: '#',
    },
    {
      icon: Users,
      name: 'Seller Events',
      description: 'Exclusive events and workshops designed for property sellers to maximize their success',
      link: '#',
    },
    {
      icon: Calendar,
      name: 'Buyer Events',
      description: 'Educational seminars and networking opportunities for prospective property buyers',
      link: '#',
    },
  ];

  return (
    <section id="affiliates" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Affiliate Offerings
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our partner services designed to complement your real estate journey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {affiliates.slice(0, 2).map((affiliate, index) => {
            const Icon = affiliate.icon;
            return (
              <a
                key={index}
                href={affiliate.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#544444] bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    {index === 0 ? (
                      <img 
                        src="https://thorntonmanaged.com/assets/image-Dfu3vW_4.png" 
                        alt="Thornton Managed Solutions" 
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-[#544444]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                        {affiliate.name}
                      </h3>
                      <ExternalLink className="h-4 w-4 text-[#544444] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-sm sm:text-base text-gray-600">
                      {affiliate.description}
                    </p>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}