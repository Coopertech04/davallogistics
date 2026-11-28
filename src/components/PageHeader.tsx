import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

export default function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-navy pt-32 pb-16 text-white md:pt-40 md:pb-20">
      <div className="absolute inset-0">
        <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-brand/30 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>
      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          {eyebrow && (
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-silver-blue mb-3">
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight">
            {title}
          </h1>
          {description && (
            <p className="mt-4 text-base md:text-lg leading-relaxed text-silver-blue">
              {description}
            </p>
          )}
          {children}
        </motion.div>
      </div>
    </section>
  );
}
