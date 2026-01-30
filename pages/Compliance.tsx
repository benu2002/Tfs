import React from 'react';
import { ShieldCheck, FileText, HardHat, HeartPulse } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';

export const Compliance: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-20">
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-tfs-blue mb-4">Compliance & Safety</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Zero compromise on labor laws, worker safety, and statutory regulations.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
               <h2 className="text-3xl font-bold text-slate-800 mb-6">100% Statutory Compliance</h2>
               <p className="text-gray-600 mb-6 text-lg">
                 Corporate clients trust us because we eliminate liability. At Trending Facility Services, every worker deployed is fully compliant with Indian Labor Laws.
               </p>
               <ul className="space-y-4">
                 {[
                   "Provident Fund (PF) Registration & Monthly Filing",
                   "ESIC Coverage for Medical Benefits",
                   "Professional Tax (PT) Compliance",
                   "Minimum Wages Act Adherence",
                   "Labor License Procurement"
                 ].map((item, idx) => (
                   <li key={idx} className="flex items-center text-slate-700 font-medium">
                     <ShieldCheck className="w-5 h-5 text-green-500 mr-3 shrink-0" />
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
            <div className="bg-blue-50 p-8 rounded-xl border border-blue-100">
              <h3 className="text-xl font-bold text-tfs-blue mb-4">Why this matters for you?</h3>
              <p className="text-gray-600 mb-4">
                Partnering with non-compliant vendors puts your organization at legal risk. With TFS, you get transparent audit trails and monthly challan submission proofs.
              </p>
              <div className="bg-white p-4 rounded shadow-sm">
                 <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Audit Ready</p>
                 <p className="text-slate-800">Our records are always maintained and ready for client audits at any time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-16">Safety & Welfare Standards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
               <HardHat className="w-12 h-12 text-tfs-orange mb-4" />
               <h3 className="text-xl font-bold mb-3">PPE & Safety Gear</h3>
               <p className="text-gray-400">All warehouse and facility staff are equipped with necessary safety shoes, jackets, and ID cards before deployment.</p>
             </div>
             <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
               <FileText className="w-12 h-12 text-tfs-orange mb-4" />
               <h3 className="text-xl font-bold mb-3">POSH Compliance</h3>
               <p className="text-gray-400">Strict adherence to Prevention of Sexual Harassment (POSH) policies to ensure a safe workplace for everyone.</p>
             </div>
             <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
               <HeartPulse className="w-12 h-12 text-tfs-orange mb-4" />
               <h3 className="text-xl font-bold mb-3">Accident Insurance</h3>
               <p className="text-gray-400">Beyond ESIC, we ensure proper reporting protocols and medical support in case of occupational hazards.</p>
             </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white text-center">
         <div className="container mx-auto px-4">
           <h2 className="text-3xl font-bold text-tfs-blue mb-6">Partner with a Compliant Vendor</h2>
           <Button size="lg" onClick={() => navigate('/contact')}>Request Compliance Documents</Button>
         </div>
      </section>
    </div>
  );
};