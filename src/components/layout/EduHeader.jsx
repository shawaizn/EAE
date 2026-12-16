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

// Header for the Energise AI Education pages, the same on every screen size:
// ☰ menu on the left, logo, Apply Now on the right. Section links, the
// Business | Education switch and Student login are in the menu.
// applyTo: '#book' on the course page, or a route such as '/ai-education-landing#book'.
export function EduHeader({ links = [], applyTo }) {
  const c = theme.colors;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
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
          {/* Hamburger */}
          <button
            type="button"
            className="-ml-1 p-2 rounded-lg transition-colors hover:bg-black/5"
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

          {/* Apply Now top right (or Student login if the page has no Apply) */}
          <div>
            {applyTo
              ? <ApplyButton to={applyTo} className="px-4 py-2.5 text-sm sm:px-5 sm:text-base" onClick={close} />
              : loginLink('px-3.5 py-2 rounded-lg text-sm font-semibold whitespace-nowrap')}
          </div>
        </div>
      </div>

      {/* Menu panel: full width on phones, a dropdown under the ☰ on bigger screens */}
      {open && (
        <>
          <div className="fixed inset-0 top-16 bg-black/30" onClick={close} aria-hidden="true" />
          <div className="absolute left-0 right-0 top-full sm:max-w-6xl sm:mx-auto sm:px-6 lg:px-8 pointer-events-none">
          <nav
            id="edu-mobile-menu"
            className="pointer-events-auto bg-white border-b sm:border sm:rounded-b-xl sm:w-80 shadow-lg max-h-[calc(100svh-4rem)] overflow-y-auto"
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
          </div>
        </>
      )}
    </header>
  );
}
