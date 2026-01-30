import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, Package, Building, Users, Clock, Briefcase } from 'lucide-react';
import { Button } from '../components/Button';

export const Services: React.FC = () => {
  const navigate = useNavigate();

  const servicesList = [
    {
      title: "Warehouse Manpower",
      icon: Package,
      desc: "Our core expertise. We provide trained staff for all warehouse functions.",
      details: ["Pickers & Packers", "Loaders & Unloaders", "Inventory Controllers", "Forklift Operators", "Scanning Operations"]
    },
    {
      title: "Last-Mile Delivery",
      icon: Truck,
      desc: "Fueling the speed of e-commerce with reliable delivery partners.",
      details: ["Bike Riders", "Van Delivery Staff", "Hub In-charge", "Sorting Staff", "Route Planners"]
    },
    {
      title: "Facility Management",
      icon: Building,
      desc: "Comprehensive solutions to maintain your corporate and industrial premises.",
      details: ["Housekeeping Services", "Security Personnel", "Technical Maintenance", "Pantry Staff", "Office Boys"]
    },
    {
      title: "Bulk Deployment",
      icon: Users,
      desc: "Rapid scaling for peak seasons (Big Billion Days, Festivals).",
      details: ["Seasonal Hiring", "Rapid Onboarding", "Temporary Staffing", "Event Manpower", "Flexi-staffing"]
    }
  ];

  const industries = [
    { name: "E-Commerce", img: "https://picsum.photos/seed/ecom/600/400" },
    { name: "Logistics", img: "https://picsum.photos/seed/trucks/600/400" },
    { name: "FMCG", img: "https://picsum.photos/seed/grocery/600/400" },
    { name: "Retail", img: "https://picsum.photos/seed/retail/600/400" }
  ];

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-slate-900 py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Services</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            End-to-end manpower solutions tailored for efficiency and reliability.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {servicesList.map((item, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-6 p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-lg transition-all">
                <div className="shrink-0">
                  <div className="w-16 h-16 bg-tfs-blue/10 rounded-lg flex items-center justify-center text-tfs-blue">
                    <item.icon className="w-8 h-8" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.desc}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center text-sm text-gray-500">
                        <span className="w-1.5 h-1.5 bg-tfs-orange rounded-full mr-2"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Staffing Models */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-tfs-blue text-center mb-12">Flexible Engagement Models</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <Clock className="w-10 h-10 text-tfs-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Temporary Staffing</h3>
              <p className="text-gray-600 text-sm">Ideal for seasonal peaks and short-term projects. Pay only for what you use.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow text-center border-t-4 border-tfs-blue">
              <Users className="w-10 h-10 text-tfs-blue mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Contractual Staffing</h3>
              <p className="text-gray-600 text-sm">Long-term workforce on our payroll, working at your facility. Complete HR management included.</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow text-center">
              <Briefcase className="w-10 h-10 text-tfs-orange mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Permanent Recruitment</h3>
              <p className="text-gray-600 text-sm">We find the talent, you hire them directly. Perfect for specialized roles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-12">Industries We Serve</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {industries.map((ind, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-lg cursor-default h-48 md:h-64">
                <img src={ind.img} alt={ind.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-center pb-6">
                  <span className="text-white font-bold text-lg">{ind.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="bg-tfs-blue py-16">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
          <div className="mb-6 md:mb-0 text-center md:text-left">
             <h2 className="text-2xl font-bold text-white mb-2">Need a customized solution?</h2>
             <p className="text-blue-100">Talk to our operations head today.</p>
          </div>
          <Button variant="white" onClick={() => navigate('/contact')}>Get a Quote</Button>
        </div>
      </section>
    </div>
  );
};