import { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Let's Connect Today
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Contact us by email, text, or call. We're here to help with all your real estate needs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:gap-12 max-w-3xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Thornton Realty and Property Solutions, LLC
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#544444] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <p className="text-gray-600 mt-1">
                      8295 Tournament Drive, Suite 150-111<br />
                      Memphis, TN 38125
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#544444] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <a 
                      href="mailto:Info@thorntonrealtyandps.com" 
                      className="text-[#544444] hover:text-[#A0815A] mt-1 block"
                    >
                      Info@thorntonrealtyandps.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#544444] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <div className="mt-1 space-y-1">
                      <p className="text-gray-600">
                        Office: <a href="tel:901-969-4578" className="text-[#544444] hover:text-[#A0815A]">901-969-4578</a>
                      </p>
                      <p className="text-gray-600">
                        Direct/Cell: <a href="tel:901-485-9655" className="text-[#544444] hover:text-[#A0815A]">901-485-9655</a>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#544444] rounded-lg flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="h-6 w-6 text-white" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Text Us</p>
                    <a 
                      href="sms:901-485-9655" 
                      className="text-[#544444] hover:text-[#A0815A] mt-1 block"
                    >
                      Send a Text Message
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}