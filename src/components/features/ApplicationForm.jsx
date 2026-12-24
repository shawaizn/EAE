import { useEffect } from 'react';
import { APPLICATION_FORM_ID, APPLICATION_FORM_URL } from '../../config/course';

const EMBED_SCRIPT = 'https://tally.so/widgets/embed.js';

// The Tally application form, shown inside the page. Tally's embed script
// sizes the frame to fit the form, so there is no inner scrollbar.
export function ApplicationForm({ linkColor }) {
  useEffect(() => {
    const load = () => window.Tally?.loadEmbeds();
    if (window.Tally) { load(); return undefined; }
    let script = document.querySelector(`script[src="${EMBED_SCRIPT}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = EMBED_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
    script.addEventListener('load', load);
    return () => script.removeEventListener('load', load);
  }, []);

  return (
    <div className="text-left">
      <iframe
        data-tally-src={`https://tally.so/embed/${APPLICATION_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
        src={`https://tally.so/embed/${APPLICATION_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
        loading="lazy"
        width="100%"
        height="1000"
        frameBorder="0"
        title="Apply for a free place: The Complete AI Course"
        className="w-full"
      />
      <p className="mt-3 text-center text-sm">
        Form not showing?{' '}
        <a href={APPLICATION_FORM_URL} target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: linkColor }}>
          Open the application form
        </a>
      </p>
    </div>
  );
}
