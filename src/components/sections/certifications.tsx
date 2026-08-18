"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Award, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

const certificates = [
  {
    id: 'fiveral-internship',
    title: 'ai automation associate — certificate of internship',
    issuer: 'fiveral ventures llp (llpin: ack-9607)',
    date: 'oct 2025 – jan 2026',
    image: '/certificates/fiveral-internship-certificate.jpg',
    description: 'completed a paid internship as an ai automation associate under guidance of fiveral ventures llp, developing production-oriented ai automation workflows, llm integrations, and event-driven backend systems.',
  },
  {
    id: 'arc-bootcamp',
    title: 'programmable money on arc bootcamp',
    issuer: 'presented by arc & encode club',
    date: 'june – july 2026',
    image: '/certificates/arc-bootcamp-certificate.jpg',
    description: 'completed the intensive programmable money on arc bootcamp covering stablecoin payments, smart contracts, and cross-border settlement.',
  },
  {
    id: 'stellar-mastery',
    title: 'stellar journey to mastery program',
    issuer: 'graduation by rise in & stellar',
    date: 'feb – apr 2026',
    image: '/certificates/stellar-journey-to-mastery-certificate.jpg',
    verificationUrl: 'https://www.risein.com/certificates/rHXxxHMp',
    description: 'graduated from the stellar journey to mastery program demonstrating smart contract development on soroban and decentralized application architecture.',
  },
];

const CertificationsSection = () => {
  const [openCerts, setOpenCerts] = useState<Record<string, boolean>>({});

  const toggleCert = (id: string) => {
    setOpenCerts((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="mt-12 sm:mt-16">
      <div className="mb-8 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
      
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-bold lowercase text-zinc-900 dark:text-white sm:text-2xl">
          certifications & programs:
        </h2>
      </div>

      <div className="space-y-4">
        {certificates.map((cert) => {
          const isOpen = !!openCerts[cert.id];

          return (
            <div
              key={cert.id}
              className="rounded-lg border border-zinc-200 bg-white p-5 transition-all dark:border-zinc-800 dark:bg-zinc-900 sm:p-6"
            >
              <div
                onClick={() => toggleCert(cert.id)}
                className="flex cursor-pointer items-start justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    <h3 className="text-base font-semibold lowercase text-zinc-900 dark:text-white sm:text-lg">
                      {cert.title}
                    </h3>
                  </div>
                  <p className="text-xs italic text-zinc-600 dark:text-zinc-400 sm:text-sm">
                    {cert.issuer} • <span className="text-zinc-500">{cert.date}</span>
                  </p>
                </div>

                <button
                  type="button"
                  aria-label="Toggle certificate view"
                  className="flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700 shrink-0 transition-colors"
                >
                  <span>{isOpen ? 'hide' : 'view certificate'}</span>
                  {isOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <p className="mt-3 text-xs leading-6 text-zinc-600 dark:text-zinc-400 sm:text-sm">
                {cert.description}
              </p>

              {isOpen && (
                <div className="mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-800 space-y-4">
                  <div className="overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      width={1200}
                      height={850}
                      className="w-full h-auto object-cover"
                    />
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300 transition-colors"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>open full image</span>
                    </a>
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>verify on rise in</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CertificationsSection;
