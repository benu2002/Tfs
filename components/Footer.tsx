import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { COMPANY_NAME, COMPANY_ADDRESS, COMPANY_EMAIL, COMPANY_PHONE, COMPANY_PHONE_ALT, NAV_ITEMS } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
               <span className="text-2xl font-bold tracking-tighter text-white">
                 <span className="text-tfs-orange">T</span>FS
               </span>
               <span className="font-semibold text-sm text-gray-300">Trending Facility Services</span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed text-sm">
              We provide reliable, compliant, and scalable manpower solutions for India's leading logistics and e-commerce companies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-tfs-orange">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-300 hover:text-white hover:translate-x-1 transition-all flex items-center text-sm">
                    <ArrowRight className="w-3 h-3 mr-2 text-tfs-orange" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-tfs-orange">Our Services</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-tfs-blue rounded-full mr-2"></span>Warehouse Manpower</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-tfs-blue rounded-full mr-2"></span>Last-Mile Delivery</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-tfs-blue rounded-full mr-2"></span>Facility Management</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-tfs-blue rounded-full mr-2"></span>Contract Staffing</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-tfs-blue rounded-full mr-2"></span>Bulk Deployment</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-tfs-orange">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-tfs-blue mt-0.5 mr-3 shrink-0" />
                <span className="text-gray-300 text-sm">{COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-tfs-blue mr-3 shrink-0" />
                <div className="flex flex-col">
                  <a href={`tel:${COMPANY_PHONE.replace(/\s/g, '')}`} className="text-gray-300 hover:text-white text-sm">{COMPANY_PHONE}</a>
                  <a href={`tel:${COMPANY_PHONE_ALT.replace(/\s/g, '')}`} className="text-gray-300 hover:text-white text-sm">{COMPANY_PHONE_ALT}</a>
                </div>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-tfs-blue mr-3 shrink-0" />
                <a href={`mailto:${COMPANY_EMAIL}`} className="text-gray-300 hover:text-white text-sm break-all">{COMPANY_EMAIL}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};