import { CheckCircle } from "lucide-react";
import aboutImage from "../../assets/hero.png";

export function About() {
  const highlights = [
    "Expert listing services with proven track record",
    "Excellent negotiation skills",
    "Deep knowledge of local market conditions",
    "Expansive referral network",
    "Personalized service for every client",
    "Professional marketing strategies",
    "Dedicated to using data and analytics to additionally maximize your return",
    "Efficient and accurate transaction management",
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-20 bg-white relative overflow-hidden"
    >
      {/* Background Image with Fade */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${aboutImage})`,
            backgroundPosition: "60% center",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/90"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            About Thornton Realty
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
            Thornton Realty and Property Solutions, LLC: Your
            Trusted Real Estate Experts. We are a full service
            firm with specialization in seller representation.
            We are focused on selling your property quickly and
            at the maximum possible valuation under the most
            optimal terms.
          </p>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
            Our commitment is to provide exceptional service,
            expert market knowledge, cutting edge data analysis
            and personalized attention for each client. Whether
            you're selling your property or searching for your
            next property opportunity, we can successfully
            partner with you to meet your objectives.
          </p>

          <div className="space-y-3 sm:space-y-4">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start gap-3"
              >
                <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-[#544444] flex-shrink-0 mt-0.5" />
                <span className="text-gray-700 text-sm sm:text-base">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}