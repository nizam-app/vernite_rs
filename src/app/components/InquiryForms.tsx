import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';

export function InquiryForms() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
    });
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="inquiry" className="py-16 sm:py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Let's Discuss Your Real Estate Strategy
          </h2>
          <p className="text-base sm:text-lg text-gray-600">
            Tell us about your needs and we'll create a customized solution for you
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 sm:p-8 rounded-lg shadow-lg">
          <div className="space-y-6">
            <div>
              <Label htmlFor="name" className="text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </Label>
              <Input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                className="w-full"
                placeholder="your.email@example.com"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                className="w-full"
                placeholder="(123) 456-7890"
              />
            </div>

            <div>
              <Label htmlFor="service" className="text-sm font-medium text-gray-700 mb-2">
                Service Interested In *
              </Label>
              <Select value={formData.service} onValueChange={(value) => handleChange('service', value)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="listing">Property Listing</SelectItem>
                  <SelectItem value="buying">Looking to Buy</SelectItem>
                  <SelectItem value="rent-lease">Rent or Lease</SelectItem>
                  <SelectItem value="after-sale">After Sale Solutions</SelectItem>
                  <SelectItem value="investment">Property Investment Advisory</SelectItem>
                  <SelectItem value="developer">Developer Solutions</SelectItem>
                  <SelectItem value="marketing">Real Estate Marketing Solutions</SelectItem>
                  <SelectItem value="management">Property and Portfolio Management</SelectItem>
                  <SelectItem value="project">Project Planning and Management</SelectItem>
                  <SelectItem value="financing">Mortgage and Financing Solutions</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="message" className="text-sm font-medium text-gray-700 mb-2">
                Tell Us How We Can Help *
              </Label>
              <Textarea
                id="message"
                required
                value={formData.message}
                onChange={(e) => handleChange('message', e.target.value)}
                className="w-full min-h-[120px]"
                placeholder="Please provide details about your real estate goals..."
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-[#544444] hover:bg-[#988F8F] text-white py-6 text-lg font-semibold"
            >
              Submit Inquiry
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}