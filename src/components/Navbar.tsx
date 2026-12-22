import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { NAV_LINKS } from '@/lib/nav';
import { CONTACT } from '@/lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isFleetPage = location.pathname === '/fleet';
  const darkHeader = isFleetPage || !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleSectionClick = (e: React.MouseEvent, sectionId: string) => {
    setOpen(false);
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        isFleetPage
          ? 'bg-[#071F3D] shadow-[0_1px_0_rgba(255,255,255,0.08),0_6px_20px_rgba(6,29,58,0.18)]'
          : scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-[0_1px_0_rgba(6,29,58,0.08),0_6px_20px_rgba(6,29,58,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between md:h-20">
        <Link to="/" aria-label="Daval Logistics home" className={darkHeader ? 'drop-shadow' : ''}>
          <Logo variant={darkHeader ? 'light' : 'dark'} />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active = Boolean(link.to && location.pathname === link.to);
            const linkClass = `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              darkHeader
                ? active
                  ? 'bg-[#0D4A91] text-white'
                  : 'text-white/90 hover:bg-white/10 hover:text-white'
                : active
                  ? 'bg-brand/10 text-brand'
                  : 'text-charcoal hover:bg-cool-grey hover:text-brand'
            }`;

            return (
              <li key={link.label}>
                {link.to ? (
                  <Link to={link.to} aria-current={active ? 'page' : undefined} className={linkClass}>
                    {link.label}
                  </Link>
                ) : (
                  <a
                    href={`/#${link.sectionId}`}
                    onClick={(e) => link.sectionId && handleSectionClick(e, link.sectionId)}
                    className={linkClass}
                  >
                    {link.label}
                  </a>
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${CONTACT.phoneTel}`}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              darkHeader ? 'text-white hover:text-silver-blue' : 'text-brand hover:text-brand-hover'
            }`}
          >
            <Phone className="h-4 w-4" />
            {CONTACT.phoneDisplay}
          </a>
          <Link
            to="/enquiry"
            className="btn btn-primary !bg-[#0D4A91] hover:!bg-[#0B3F7A]"
          >
            Make an Enquiry
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={`lg:hidden flex h-11 w-11 items-center justify-center rounded-lg transition-colors ${
            darkHeader ? 'text-white hover:bg-white/10' : 'text-navy hover:bg-cool-grey'
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className={`lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t ${
              isFleetPage ? 'border-white/10 bg-[#071F3D]' : 'border-cool-grey bg-white'
            }`}
          >
            <ul className="container-page flex flex-col py-4">
              {NAV_LINKS.map((link) => {
                const active = Boolean(link.to && location.pathname === link.to);
                const linkClass = `block rounded-lg px-2 py-3 font-medium ${
                  isFleetPage
                    ? active
                      ? 'bg-[#0D4A91] text-white'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                    : active
                      ? 'bg-brand/10 text-brand'
                      : 'text-charcoal hover:bg-cool-grey'
                }`;

                return (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        aria-current={active ? 'page' : undefined}
                        className={linkClass}
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={`/#${link.sectionId}`}
                        onClick={(e) => link.sectionId && handleSectionClick(e, link.sectionId)}
                        className={linkClass}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                );
              })}
              <li className="mt-2 flex flex-col gap-2">
                <a
                  href={`tel:${CONTACT.phoneTel}`}
                  className={`btn ${isFleetPage ? 'btn-outline-light' : 'btn-secondary'}`}
                >
                  <Phone className="h-4 w-4" /> {CONTACT.phoneDisplay}
                </a>
                <Link
                  to="/enquiry"
                  className="btn btn-primary !bg-[#0D4A91] hover:!bg-[#0B3F7A]"
                >
                  Make an Enquiry
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
