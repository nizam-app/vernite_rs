import { Tag, Search, Home, Wrench, Building2, Megaphone, Landmark, HardHat, CreditCard } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Tag,
      title: 'Property Listing',
      description: 'More access to qualified buyers, personalized marketing and expert analysis to maximize your property investment',
    },
    {
      icon: Search,
      title: 'Looking to Buy?',
      description: 'With our local area knowledge and connections we can assist you with the purchase of your first property, relocation or investment purchase. By referral we can assist you with buying in most any state.',
    },
    {
      icon: Home,
      title: 'Rent or Lease?',
      description: 'Short term, long term, residential or commercial, we can provide the necessary guidance aimed to support your goal.',
    },
    {
      icon: Wrench,
      title: 'After Sale Solutions',
      description: 'Your experience matters and we provide post-sale support offering inclusive of interior readiness packages',
    },
    {
      icon: Building2,
      title: 'Developer Solutions',
      description: 'New Community management and sales support designed to quickly and strategically sale out both new and reemerging developments',
    },
    {
      icon: Megaphone,
      title: 'Real Estate Marketing Solutions',
      description: 'Strategically crafted marketing package inclusive of curated campaigns designed just for your unique property requirements',
    },
    {
      icon: Landmark,
      title: 'Real Estate Property and Portfolio Management',
      description: 'Discover solutions to increase and maintain property values. Property management inclusive of tenant relations and financial reporting. Support investors with the discovery of potentially high performing and strategic real estate opportunities',
    },
    {
      icon: HardHat,
      title: 'Project Planning and Management Solutions',
      description: 'Solutions to support property renovations inclusive of project planning to revive your property on time and at budget',
    },
    {
      icon: CreditCard,
      title: 'Mortgage and Financing Affiliate Solutions',
      description: 'Through affiliate partners we can assist you in connecting to secure reliable fair financing and insurance services',
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive real estate solutions tailored to your unique needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#544444] bg-opacity-10 rounded-lg flex items-center justify-center mb-4 sm:mb-6">
                  <span className="text-2xl sm:text-3xl">
                    {service.title.includes('Listing') && '🏷️'}
                    {service.title.includes('Buy') && '🔍'}
                    {service.title.includes('Rent') && '🏠'}
                    {service.title.includes('After Sale') && '🔧'}
                    {service.title.includes('Developer') && '🏢'}
                    {service.title.includes('Marketing') && '📢'}
                    {service.title.includes('Portfolio') && '📈'}
                    {service.title.includes('Project') && '📋'}
                    {service.title.includes('Mortgage') && '💳'}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}