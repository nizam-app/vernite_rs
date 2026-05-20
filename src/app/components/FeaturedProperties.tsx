import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { MapPin, Bed, Bath, Square } from 'lucide-react';

export function FeaturedProperties() {
  const properties = [
    {
      image: 'https://ssl.cdn-redfin.com/photo/176/islphoto/707/genIslnoResize.10221707_1_0.webp',
      // image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZXxlbnwxfHx8fDE3Mzc5MzYwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Modern Family Home',
      location: 'Memphis, TN',
      price: '$425,000',
      beds: 4,
      baths: 3,
      sqft: '2,500',
    },
    {
      image: 'https://photos.prod.cirrussystem.net/778/9f3259533161cfe3c5dd38c0f024e7cd/3461311344.jpeg?d=s',
      // image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtb2Rlcm4lMjBob3VzZXxlbnwxfHx8fDE3Mzc5MzYwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Luxury Estate',
      location: 'Germantown, TN',
      price: '$850,000',
      beds: 5,
      baths: 4,
      sqft: '4,200',
    },
    {
      image: 'https://ap.rdcpix.com/d8b381681f04b4a04221f4c389fb1762l-m3493331835od-w480_h360.webp',
      // image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtb2Rlcm4lMjBob3VzZXxlbnwxfHx8fDE3Mzc5MzYwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Contemporary Townhouse',
      location: 'Collierville, TN',
      price: '$325,000',
      beds: 3,
      baths: 2.5,
      sqft: '1,850',
    },
  ];

  return (
    <section id="featured" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our selection of premium properties
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {properties.map((property, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden cursor-pointer"
            >
              <div className="relative h-48 sm:h-56">
                <ImageWithFallback
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                {/* <div className="absolute top-4 right-4 bg-[#544444] text-white px-3 py-1 rounded-full font-semibold text-sm">
                  {property.price}
                </div> */}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {property.title}
                </h3>
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{property.location}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-1">
                    <Bed className="h-4 w-4" />
                    <span>{property.beds} Beds</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="h-4 w-4" />
                    <span>{property.baths} Baths</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Square className="h-4 w-4" />
                    <span>{property.sqft} sqft</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}