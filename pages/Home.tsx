import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Truck, Users, ShieldCheck, Building2 } from 'lucide-react';
import { Button } from '../components/Button';
import { CLIENTS, STATS, SERVICES, COMPANY_PHONE } from '../constants';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-slate-900 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/logistics2/1920/1080" 
            alt="Warehouse Operations" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center bg-tfs-blue/20 border border-tfs-blue/40 rounded-full px-4 py-1 mb-6">
              <span className="text-tfs-orange font-bold text-xs uppercase tracking-widest mr-2">Trusted Partner</span>
              <span className="text-blue-100 text-xs">For Industry Leaders</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
              Reliable Manpower at Scale for <span className="text-tfs-orange">Logistics & E-Commerce</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
              Deploy 1000+ verified workers across warehouses, delivery hubs, and facility centers. Trusted by Amazon, Flipkart, and Swiggy for speed and compliance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={() => navigate('/contact')}>
                Request Manpower
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-tfs-blue" onClick={() => navigate('/services')}>
                Explore Services
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-tfs-blue py-10 relative z-20 -mt-8 mx-4 md:mx-0 md:mt-0 rounded-lg md:rounded-none shadow-xl md:shadow-none">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-blue-800/50">
            {STATS.map((stat, index) => (
              <div key={index} className="p-2">
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm md:text-base text-blue-200 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-lg font-bold text-gray-500 uppercase tracking-widest mb-10">Trusted By Industry Leaders</h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-80">
            {CLIENTS.map((client, index) => (
              <div key={index} className="text-xl md:text-2xl font-bold text-gray-400 grayscale hover:grayscale-0 hover:text-tfs-blue transition-all duration-300 cursor-default">
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-tfs-blue mb-4">Comprehensive Workforce Solutions</h2>
            <p className="text-gray-600 text-lg">
              From the warehouse floor to the last mile, we provide disciplined staff tailored to your operational needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
                <div className="w-14 h-14 bg-blue-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-tfs-blue transition-colors">
                  <service.icon className="w-7 h-7 text-tfs-blue group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-gray-500 mb-6 leading-relaxed text-sm">
                  {service.description}
                </p>
                <div className="flex items-center text-tfs-orange font-semibold text-sm cursor-pointer" onClick={() => navigate('/services')}>
                  Learn More <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://picsum.photos/seed/workers1/800/600" 
                alt="Disciplined Workforce" 
                className="rounded-lg shadow-2xl object-cover"
              />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-tfs-blue mb-6">Why Partner with Trending Facility Services?</h2>
              <p className="text-gray-600 text-lg mb-8">
                In a fast-paced logistics environment, reliability is everything. We ensure your operations never stop due to manpower shortage.
              </p>

              <div className="space-y-6">
                {[
                  { title: "1000+ Verified Workforce", desc: "Background checked and trained staff ready for deployment." },
                  { title: "Fast Replacement Guarantee", desc: "Immediate replacements to ensure zero downtime." },
                  { title: "Compliance Ready", desc: "Full adherence to PF, ESIC, and labor laws." },
                  { title: "Dedicated Supervisors", desc: "On-site supervision to manage attendance and productivity." }
                ].map((item, idx) => (
                  <div key={idx} className="flex">
                    <div className="mr-4 mt-1">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-tfs-orange" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-800">{item.title}</h4>
                      <p className="text-gray-500 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Button onClick={() => navigate('/about')}>More About Us</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-tfs-blue py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Scale Your Operations?</h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Get a customized manpower quote tailored to your warehouse or facility needs within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="white" size="lg" onClick={() => navigate('/contact')}>
              Get a Quote Now
            </Button>
            <a 
              href={`https://wa.me/${COMPANY_PHONE.replace(/[^0-9]/g, '')}`} 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded border-2 border-white text-white hover:bg-white/10 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};