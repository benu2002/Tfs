import React from 'react';
import { Target, Lightbulb, Shield, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-tfs-blue mb-4">About Us</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Building the backbone of India's supply chain with discipline, efficiency, and scale.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
             <div>
               <h2 className="text-3xl font-bold text-slate-800 mb-6">Who We Are</h2>
               <p className="text-gray-600 mb-6 leading-relaxed">
                 Trending Facility Services is a premier manpower supply and facility management company headquartered in Bangalore. Founded with a vision to bridge the gap between corporate demand and skilled labor, we have grown into a trusted partner for over 6 major enterprise clients including e-commerce giants and logistics leaders.
               </p>
               <p className="text-gray-600 mb-6 leading-relaxed">
                 We don't just supply labor; we provide workforce solutions. Our focus on discipline, compliance, and operational efficiency ensures that our clients can focus on their core business while we handle the complexities of staffing.
               </p>
               <div className="grid grid-cols-2 gap-6 mt-8">
                 <div className="bg-slate-50 p-4 rounded border-l-4 border-tfs-orange">
                   <span className="block text-2xl font-bold text-tfs-blue mb-1">6+</span>
                   <span className="text-sm text-gray-500">Major Corporate Clients</span>
                 </div>
                 <div className="bg-slate-50 p-4 rounded border-l-4 border-tfs-blue">
                   <span className="block text-2xl font-bold text-tfs-blue mb-1">100%</span>
                   <span className="text-sm text-gray-500">Compliance Record</span>
                 </div>
               </div>
             </div>
             <div>
               <img 
                 src="https://picsum.photos/seed/office/800/600" 
                 alt="Corporate Office Team" 
                 className="rounded-lg shadow-xl"
               />
             </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-tfs-blue py-20 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-blue-800/50 p-8 rounded-lg border border-blue-700">
              <div className="flex items-center mb-6">
                <Target className="w-10 h-10 text-tfs-orange mr-4" />
                <h3 className="text-2xl font-bold">Our Mission</h3>
              </div>
              <p className="text-blue-100 leading-relaxed">
                To empower businesses with reliable, compliant, and efficient manpower solutions that drive operational excellence. We aim to be the most trusted partner in the facility management ecosystem by prioritizing worker welfare and client satisfaction.
              </p>
            </div>
            <div className="bg-blue-800/50 p-8 rounded-lg border border-blue-700">
              <div className="flex items-center mb-6">
                <Lightbulb className="w-10 h-10 text-tfs-orange mr-4" />
                <h3 className="text-2xl font-bold">Our Vision</h3>
              </div>
              <p className="text-blue-100 leading-relaxed">
                To become the leading workforce aggregator in South India, known for setting industry standards in safety, training, and ethical employment practices within the logistics and facility management sectors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center text-tfs-blue mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-tfs-blue" />
              </div>
              <h3 className="text-xl font-bold mb-3">Compliance First</h3>
              <p className="text-gray-600">Strict adherence to labor laws, PF, and ESIC regulations to protect both clients and workers.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-tfs-blue" />
              </div>
              <h3 className="text-xl font-bold mb-3">People Centric</h3>
              <p className="text-gray-600">We believe a well-treated workforce is a productive workforce. We invest in their training and safety.</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-tfs-blue" />
              </div>
              <h3 className="text-xl font-bold mb-3">Result Oriented</h3>
              <p className="text-gray-600">We measure our success by the operational efficiency and uptime of our clients' facilities.</p>
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <Button onClick={() => navigate('/contact')} size="lg">Partner With Us</Button>
          </div>
        </div>
      </section>
    </div>
  );
};