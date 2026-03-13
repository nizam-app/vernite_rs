import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function Hero() {
  const scrollToInquiry = () => {
    const element = document.getElementById('inquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://static.wixstatic.com/media/1f61efae29544e399eb2b9618d886861.jpeg/v1/fill/w_980,h_760,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/1f61efae29544e399eb2b9618d886861.jpeg"
          alt="Modern commercial interior space"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 sm:mb-8">
          Your Trusted Real Estate Experts
        </h1>
        <p className="text-base sm:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
          Thornton Realty and Property Solutions, LLC is committed to driving results within the real estate industry. We use technology and data driven insights to provide personalized solutions. We are a full-service firm; specializing in seller representation. We are your proven professionals experienced in all aspects of Residential, Commercial, Investment Property, Land and Property Management Solutions.
        </p>
        <div className="flex justify-center">
          <button 
            onClick={scrollToInquiry}
            className="px-6 sm:px-8 py-3 sm:py-4 bg-[#544444] text-white rounded-lg hover:bg-[#988F8F] transition text-base sm:text-lg font-semibold"
          >
            Let's Discuss Your Real Estate Strategy
          </button>
        </div>
      </div>
    </section>
  );
}