import React from 'react';
import Image from 'next/image';
import { Award, ExternalLink } from 'lucide-react';

const certificates = [
  {
    title: 'programmable money on arc bootcamp',
    issuer: 'presented by arc & encode club',
    date: 'june – july 2026',
    image: '/certificates/arc-bootcamp-certificate.jpg',
    description: 'completed the intensive programmable money on arc bootcamp covering stablecoin payments, smart contracts, and cross-border settlement.',
  },
  {
    title: 'stellar journey to mastery program',
    issuer: 'graduation by rise in & stellar',
    date: 'feb – apr 2026',
    image: '/certificates/stellar-journey-to-mastery-certificate.jpg',
    verificationUrl: 'https://www.risein.com/certificates/rHXxxHMp',
    description: 'graduated from the stellar journey to mastery program demonstrating smart contract development on soroban and decentralized application architecture.',
  },
];

const CertificationsSection = () => {
  return (
    <section className="mt-12 sm:mt-16">
      <div className="mb-8 h-px w-full bg-zinc-300 dark:bg-zinc-800" />
      
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-xl font-bold lowercase text-zinc-900 dark:text-white sm:text-2xl">
          certifications & programs:
        </h2>
      </div>

      <div className="space-y-8">
        {certificates.map((cert) => (
          <div
            key={cert.title}
            className="group rounded-lg border border-zinc-200 bg-white p-5 transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 sm:p-6"
          >
            <div className="mb-3 flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <h3 className="text-base font-semibold lowercase text-zinc-900 dark:text-white sm:text-lg">
                  {cert.title}
                </h3>
              </div>
              <span className="text-xs text-zinc-500 dark:text-zinc-400">
                {cert.date}
              </span>
            </div>

            <p className="mb-2 text-xs italic text-zinc-600 dark:text-zinc-400 sm:text-sm">
              {cert.issuer}
            </p>

            <p className="mb-4 text-xs leading-6 text-zinc-600 dark:text-zinc-400 sm:text-sm">
              {cert.description}
            </p>

            <div className="overflow-hidden rounded-md border border-zinc-200 dark:border-zinc-800 mb-4 bg-zinc-50 dark:bg-zinc-950">
              <Image
                src={cert.image}
                alt={cert.title}
                width={1200}
                height={850}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </div>

            <div className="flex flex-wrap gap-4 pt-1">
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-900 hover:text-zinc-600 dark:text-white dark:hover:text-zinc-300 transition-colors"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>view full certificate</span>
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
        ))}
      </div>
    </section>
  );
};

export default CertificationsSection;
