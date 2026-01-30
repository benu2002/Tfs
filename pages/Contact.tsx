import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE, COMPANY_PHONE_ALT } from '../constants';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    requirement: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for your interest. Our team will contact you shortly.');
    setFormData({ name: '', company: '', phone: '', email: '', requirement: '' });
  };

  return (
    <div className="pt-20">
      <section className="bg-tfs-blue py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Get in touch for reliable manpower solutions in Bangalore.
          </p>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
            
            {/* Contact Info Side */}
            <div className="bg-slate-900 p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-8">Get a Quote</h3>
                <p className="text-gray-400 mb-10">
                  Fill out the form to request a callback. We typically respond within 2 hours during business days.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-tfs-orange mr-4 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg">Office Location</h4>
                      <p className="text-gray-400">{COMPANY_ADDRESS}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 text-tfs-orange mr-4 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg">Phone</h4>
                      <p className="text-gray-400">{COMPANY_PHONE}</p>
                      <p className="text-gray-400">{COMPANY_PHONE_ALT}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 text-tfs-orange mr-4 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg">Email</h4>
                      <p className="text-gray-400 break-all">{COMPANY_EMAIL}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-12">
                 <h4 className="font-bold text-lg mb-4">Operations Available In</h4>
                 <div className="flex flex-wrap gap-2">
                   {['Bangalore', 'Electronic City', 'Whitefield', 'Peenya', 'Bommasandra'].map(area => (
                     <span key={area} className="bg-slate-800 text-xs px-3 py-1 rounded-full border border-slate-700">{area}</span>
                   ))}
                 </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="p-10">
              <h3 className="text-2xl font-bold text-tfs-blue mb-6">Send us a message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-tfs-blue focus:ring-1 focus:ring-tfs-blue outline-none transition-all"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                    <input 
                      type="text" 
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-tfs-blue focus:ring-1 focus:ring-tfs-blue outline-none transition-all"
                      placeholder="Company Pvt Ltd"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-tfs-blue focus:ring-1 focus:ring-tfs-blue outline-none transition-all"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-tfs-blue focus:ring-1 focus:ring-tfs-blue outline-none transition-all"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Requirement Type</label>
                  <select 
                    name="requirement"
                    value={formData.requirement}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-tfs-blue focus:ring-1 focus:ring-tfs-blue outline-none transition-all"
                  >
                    <option value="">Select Requirement</option>
                    <option value="Warehouse Manpower">Warehouse Manpower</option>
                    <option value="Delivery Staff">Delivery Staff</option>
                    <option value="Facility Management">Facility Management</option>
                    <option value="Bulk Hiring">Bulk Hiring</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <Button type="submit" fullWidth size="lg">
                  Send Request <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};