'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  FileCheck2,
  Fuel,
  Landmark,
  Route,
  ShieldCheck,
} from 'lucide-react';
import { ScrollRevealSection } from '@/components/common/ScrollRevealSection';

interface NocServicesSectionProps {
  onOpenQuote: (serviceName?: string) => void;
}

const nocServices = [
  {
    title: 'DM & Development Authority NOC',
    description: 'Approvals for commercial sites, warehouses, logistics hubs and private properties.',
    icon: Landmark,
  },
  {
    title: 'NHAI Highway Access NOC',
    description: 'Access, approach road and deceleration or acceleration lane clearances.',
    icon: Route,
  },
  {
    title: 'Forest & Environment NOC',
    description: 'Documentation and liaisoning for forest, environment and statutory approvals.',
    icon: ShieldCheck,
  },
  {
    title: 'PWD & Road Connectivity NOC',
    description: 'Road connectivity permissions and Public Works Department clearances.',
    icon: Building2,
  },
  {
    title: 'PESO / Explosives Clearance',
    description: 'Safety and compliance support for fuel stations and hazardous installations.',
    icon: Fuel,
  },
  {
    title: 'Utility Pipeline NOC',
    description: 'Clearances for gas, water and underground utility crossings.',
    icon: FileCheck2,
  },
];

const NOC_IMAGES = [
  '/images/NOC_sec_1.png',
  '/images/NOC_sec_2.png',
  '/images/NOC_sec_3.png',
  '/images/NOC_sec_4.png',
  '/images/NOC_sec_5.png',
];

export const NocServicesSection: React.FC<NocServicesSectionProps> = ({ onOpenQuote }) => {
  const [activeImage, setActiveImage] = useState(0);
  const basePath = process.env.NODE_ENV === 'production' ? '/vardha-build-projects' : '';

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % NOC_IMAGES.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <ScrollRevealSection id="noc-services" className="relative overflow-hidden bg-slate-950 py-16 sm:py-20">
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {NOC_IMAGES.map((image, index) => (
          <img
            key={image}
            src={`${basePath}${image}`}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              activeImage === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>

      <div className="absolute inset-0 z-[1] bg-slate-950/25" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/70 via-slate-950/35 to-slate-950/10" />

      <div className="absolute inset-x-0 bottom-5 z-[3] flex justify-center pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-slate-950/40 px-3 py-2 backdrop-blur-sm">
          {NOC_IMAGES.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Show NOC background image ${index + 1}`}
              aria-current={activeImage === index}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeImage === index ? 'w-8 bg-cyan-400' : 'w-2.5 bg-white/55 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] gap-10 lg:gap-14 items-center">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
              Government Liaisoning
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-black leading-tight text-white">
              Complete <span className="text-cyan-400">NOC Services</span>
            </h2>
            <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-sm sm:text-base leading-relaxed text-slate-300">
              From application preparation to final approval, we manage statutory documentation and departmental coordination for faster project clearance.
            </p>
            <a
              href="https://wa.me/918059334212?text=Hello%20Vardha%20Build%20Projects%2C%20I%20need%20professional%20consultation%20for%20NOC%20approval.%20Please%20share%20details%20about%20the%20documents%2C%20process%2C%20timeline%2C%20and%20fees."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-cyan-500 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-950/40 transition-all hover:bg-cyan-400"
            >
              Get NOC Consultation
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nocServices.map((service) => {
              const Icon = service.icon;
              return (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => onOpenQuote(service.title)}
                  className="group text-left rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/70 hover:bg-slate-900"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-300">{service.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">{service.description}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ScrollRevealSection>
  );
};
