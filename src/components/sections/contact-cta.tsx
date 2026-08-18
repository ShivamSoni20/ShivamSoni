import React from 'react';

const ContactCta = () => {
  return (
    <section className="my-12 sm:my-16">
      <p className="text-center text-sm leading-7 text-zinc-600 dark:text-zinc-400 sm:text-left sm:text-base">
        if you're interested in collaborating on building developer tools, autonomous ai agents, or discussing web3/defi architecture, feel free to dm me on{' '}
        <a
          href="https://x.com/shivam_soni18"
          className="font-medium text-black underline decoration-zinc-200 decoration-4 transition-colors hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          x
        </a>
        , connect on{' '}
        <a
          href="https://www.linkedin.com/in/shivamsoni28/"
          className="font-medium text-black underline decoration-zinc-200 decoration-4 transition-colors hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin
        </a>
        , or drop me an{' '}
        <a
          href="mailto:shivamsoni01118@gmail.com"
          className="font-medium text-black underline decoration-zinc-200 decoration-4 transition-colors hover:text-zinc-700 dark:text-white dark:decoration-zinc-700 dark:hover:text-zinc-300"
        >
          email
        </a>
        . i will get back to you within 2 business days. i'm always open to new ideas, hackathons, and high-impact projects!
      </p>
    </section>
  );
};

export default ContactCta;