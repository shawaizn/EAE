import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { eduTheme as theme } from '../../styles/theme';
import { LogoHorizontal } from '../branding/Logo';

// Business site lives at /business on the same host as the app (/app).
const siteBase = (import.meta.env.VITE_BASENAME || '/EAE/app').replace(/\/app$/, '') + '/';

function SiteSwitch({ className }) {
  const c = theme.colors;
  return (
    <span className={`${className} p-[3px] rounded-full border`} style={{ borderColor: c.border.subtle, backgroundColor: '#F6F6F6' }} role="navigation" aria-label="Energise AI sites">
      <a href={`${siteBase}business/`} className="px-3 py-1.5 rounded-full text-xs font-semibold transition-colors hover:opacity-80" style={{ color: c.text.secondary }}>
        Business
      </a>
      <span aria-current="page" className="px-3 py-1.5 rounded-full text-xs font-semibold" style={{ backgroundColor: c.brand.fill, color: c.brand.onFill }}>
        Education
      </span>
    </span>
  );
}

function ApplyButton({ to, className = '', onClick }) {
  const c = theme.colors;
  const cls = `inline-flex items-center justify-center rounded-lg font-bold whitespace-nowrap transition-transform hover:scale-105 shadow-sm ${className}`;
  const style = { backgroundColor: c.brand.fill, color: c.brand.onFill };
  return to.startsWith('#')
    ? <a href={to} className={cls} style={style} onClick={onClick}>Apply Now</a>
    : <Link to={to} className={cls} style={style} onClick={onClick}>Apply Now</Link>;
}

// Header for the Energise AI Education pages.
// Desktop (lg+): logo, section links, Business | Education switch, Apply Now, Student login.
// Phones and tablets: ☰ menu on the left, logo, Apply Now on the right; everything else is in the menu.
// applyTo: '#book' on the course page, or a route such as '/ai-education-landing#book'.
export function EduHeader({ links = [], applyTo }) {
  const c = theme.colors;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); };
  }, [open]);

  const loginLink = (cls) => (
    <Link to="/hub" onClick={close} className={cls} style={{ backgroundColor: c.text.primary, color: '#fff' }}>
      Student login
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 bg-white border-b" style={{ borderColor: c.border.subtle }}>
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 gap-2 sm:gap-3">
          {/* Hamburger (phones and tablets) */}
          <button
            type="button"
            className="lg:hidden -ml-1 p-2 rounded-lg transition-colors hover:bg-black/5"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="edu-mobile-menu"
            style={{ color: c.text.primary }}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>

          <Link to="/ai-education-landing" onClick={close} aria-label="Energise AI Education home" className="flex-shrink-0 mr-auto">
            <LogoHorizontal size="sm" accent={c.brand.fill} accentText={c.accent.cyan} />
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-medium transition-colors hover:opacity-70" style={{ color: c.text.primary }}>
                {l.label}
              </a>
            ))}
            <SiteSwitch className="inline-flex" />
            {applyTo && <ApplyButton to={applyTo} className="px-3.5 py-2 text-sm" />}
            {loginLink('px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors')}
          </nav>

          {/* Phones and tablets: Apply Now top right (or Student login if the page has no Apply) */}
          <div className="lg:hidden">
            {applyTo
              ? <ApplyButton to={applyTo} className="px-4 py-2.5 text-sm" onClick={close} />
              : loginLink('px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap')}
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      {open && (
        <>
          <div className="lg:hidden fixed inset-0 top-16 bg-black/30" onClick={close} aria-hidden="true" />
          <nav
            id="edu-mobile-menu"
            className="lg:hidden absolute left-0 right-0 top-full bg-white border-b shadow-lg max-h-[calc(100svh-4rem)] overflow-y-auto"
            style={{ borderColor: c.border.subtle }}
            aria-label="Menu"
          >
            <div className="px-4 py-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  className="block py-3.5 text-lg font-semibold border-b"
                  style={{ color: c.text.primary, borderColor: c.border.subtle }}
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-4 pb-2 flex flex-col gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: c.text.muted }}>Energise AI sites</p>
                  <SiteSwitch className="inline-flex" />
                </div>
                {loginLink('block w-full text-center px-4 py-3 rounded-lg text-base font-semibold')}
              </div>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
