import { useEffect, useState } from 'react';
import { STRIPE_BUY_BUTTON_ID, STRIPE_PUBLISHABLE_KEY } from '../../config/course';

const SCRIPT_SRC = 'https://js.stripe.com/v3/buy-button.js';

// Loads Stripe's buy-button script once, then renders the <stripe-buy-button>.
// If the script can't load (blocked, offline), shows a message instead of a blank space.
export function StripeBuyButton({ fallback }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (window.customElements?.get('stripe-buy-button')) return undefined;
    let script = document.querySelector(`script[src="${SCRIPT_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = SCRIPT_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    const onError = () => setFailed(true);
    script.addEventListener('error', onError);
    const timer = setTimeout(() => {
      if (!window.customElements?.get('stripe-buy-button')) setFailed(true);
    }, 10000);
    return () => { script.removeEventListener('error', onError); clearTimeout(timer); };
  }, []);

  if (failed) return fallback ?? null;

  return (
    <stripe-buy-button
      buy-button-id={STRIPE_BUY_BUTTON_ID}
      publishable-key={STRIPE_PUBLISHABLE_KEY}
    />
  );
}
