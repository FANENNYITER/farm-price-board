import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

type PriceKey = 'eggs' | 'tomatoes' | 'peppers';
const originals: Record<PriceKey, string> = { eggs: '$4.50', tomatoes: '$3.00', peppers: '$2.75' };
const products: { key: PriceKey; name: string; detail: string; symbol: string; badge: string }[] = [
  { key: 'eggs', name: 'Farm eggs', detail: 'Free-range · half dozen', symbol: '✳', badge: 'wheat-badge' },
  { key: 'tomatoes', name: 'Vine tomatoes', detail: 'Sun-ripened · per lb', symbol: '●', badge: 'tomato-badge' },
  { key: 'peppers', name: 'Sweet peppers', detail: 'Mixed colors · per lb', symbol: '●', badge: 'pepper-badge' },
];
const storageKey = 'green-acres-local-prices-v1';
type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

function App() {
  const [prices, setPrices] = useState<Record<PriceKey, string>>(originals);
  const [editing, setEditing] = useState(false);
  const [status, setStatus] = useState('Price edits stay on this device.');
  const [online, setOnline] = useState(navigator.onLine);
  const [installPrompt, setInstallPrompt] = useState<InstallPrompt | null>(null);
  const [installed, setInstalled] = useState(false);
  const [date] = useState(() => new Intl.DateTimeFormat('en', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date()));

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null') as Partial<Record<PriceKey, string>> | null;
      if (saved) {
        const next = { ...originals };
        products.forEach(({ key }) => { if (typeof saved[key] === 'string' && validPrice(saved[key]!)) next[key] = validPrice(saved[key]!)!; });
        setPrices(next);
        setStatus('Your local prices are saved on this device.');
      }
    } catch { setStatus('Price edits stay on this device.'); }
    const update = () => setOnline(navigator.onLine);
    const beforeInstall = (event: Event) => { event.preventDefault(); setInstallPrompt(event as InstallPrompt); };
    const appInstalled = () => { setInstalled(true); setInstallPrompt(null); };
    window.addEventListener('online', update); window.addEventListener('offline', update);
    window.addEventListener('beforeinstallprompt', beforeInstall); window.addEventListener('appinstalled', appInstalled);
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
      window.addEventListener('load', () => { void navigator.serviceWorker.register('/service-worker.js').catch(() => undefined); }, { once: true });
    }
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update); window.removeEventListener('beforeinstallprompt', beforeInstall); window.removeEventListener('appinstalled', appInstalled); };
  }, []);

  function save() {
    const normalized = {} as Record<PriceKey, string>;
    for (const { key } of products) {
      const value = validPrice(prices[key]);
      if (!value) { setStatus('Enter a valid amount, such as 4.50.'); document.querySelector<HTMLInputElement>(`#price-${key}`)?.focus(); return; }
      normalized[key] = value;
    }
    setPrices(normalized);
    try { localStorage.setItem(storageKey, JSON.stringify(normalized)); setStatus('Saved on this device only.'); }
    catch { setStatus('Browser storage unavailable; edits are not saved.'); }
    setEditing(false);
  }
  function reset() {
    setPrices(originals); setEditing(false);
    try { localStorage.removeItem(storageKey); setStatus('Sample prices restored on this device.'); }
    catch { setStatus('Sample prices restored for this visit.'); }
  }
  async function install() {
    if (!installPrompt) return;
    await installPrompt.prompt(); await installPrompt.userChoice;
    setInstallPrompt(null);
  }

  return <>
    <a className="skip-link" href="#main">Skip to the price board</a>
    <header className="masthead" id="home">
      <a className="wordmark" href="#home" aria-label="Green Acres farm stand home"><svg className="leaf-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M39 8C20 7 9 15 9 29c0 6 4 10 10 10C34 39 41 23 39 8Z"/><path d="M10 39c7-10 15-16 25-22"/></svg><span>GREEN ACRES <small>FARM STAND · EST. 1986</small></span></a>
      <div className="mast-right"><span className="open-tag"><i/> HARVEST BOARD</span><a className="phone-link" href="tel:+15550140286">Call the farm <span aria-hidden="true">↗</span></a></div>
    </header>
    <main id="main">
      <section className="field-intro" aria-labelledby="page-title">
        <div className="intro-copy"><p className="kicker">FIELD NOTES · THE DAILY PICK</p><h1 id="page-title">Harvest<br/><em>market.</em></h1><p className="dek">A little dirt under the nails. A good thing on the table. Here’s what we’ve gathered at Green Acres.</p><a className="jump-link" href="#prices">Browse today’s board <span aria-hidden="true">↓</span></a></div>
        <div className="field-art" aria-label="Harvest-red sun setting over wheat rows" role="img"><div className="paint-sun"/><svg className="wheat" viewBox="0 0 500 330" aria-hidden="true"><path d="M40 310C140 225 238 230 500 105v225H40Z" fill="#542f23"/><path d="M0 291c115-76 218-73 500-190M0 319c119-58 258-55 500-151" fill="none" stroke="#a66036" strokeWidth="4"/><path d="M272 327c-2-78-12-150-36-221m-1 37c-21-8-32-19-35-36 21 6 34 17 41 36m-34 45c-23-8-35-20-38-37 22 6 36 18 44 37m64 73c4-72 21-138 52-202m-42 43c22-10 33-23 34-40-21 8-34 21-41 41m24 58c23-10 35-23 36-40-21 8-35 20-43 41" fill="none" stroke="#e4b956" strokeWidth="6" strokeLinecap="round"/><path d="M120 322c-1-47-10-86-26-119m-3 28c-18-6-27-16-29-31 18 6 29 15 36 31m42 84c4-41 17-77 39-109m-29 28c19-7 29-18 30-32-18 6-29 16-36 32" fill="none" stroke="#d89b42" strokeWidth="5" strokeLinecap="round"/></svg><span className="round-stamp">GROWN<br/>NEARBY<br/>✳</span><span className="art-caption">LATE-SEASON LIGHT · GREEN ACRES</span></div>
        <div className="intro-rule"><span>LOCAL HARVEST · HONEST PRICES</span><span>ISSUE Nº 01 <b className="wiggle" aria-hidden="true">✳</b></span></div>
      </section>
      <section className="market-section" id="prices" aria-labelledby="board-title">
        <div className="section-title"><div><p className="kicker dark">TODAY AT THE STAND</p><h2 id="board-title">The chalkboard <span>list</span></h2></div><div className="date-block"><span className="date-ornament" aria-hidden="true">✳</span><span>MARKED FRESH<br/><strong>{date}</strong></span></div></div>
        <div className="market-grid"><div className="board-wrap"><div className="board" aria-label="Sample farm stand price list"><div className="board-heading"><span>FROM OUR FIELDS &amp; COOP</span><span>PRICE</span></div>
          {products.map(product => <div className="price-line" key={product.key}><span className={`crop-badge ${product.badge}`} aria-hidden="true">{product.symbol}</span><div className="crop-name"><strong>{product.name}</strong><small>{product.detail}</small></div>{editing ? <input id={`price-${product.key}`} className="price price-input" aria-label={`Edit ${product.name} price`} inputMode="decimal" value={prices[product.key]} onChange={event => setPrices(current => ({ ...current, [product.key]: event.target.value }))} onKeyDown={event => { if (event.key === 'Enter') save(); }}/> : <span className="price">{prices[product.key]}</span>}</div>)}
          <p className="sample-note">Sample prices for demonstration · call to confirm today’s availability.</p>
          <div className="board-tools"><button className="board-button" type="button" onClick={() => editing ? save() : (setEditing(true), setStatus('Edit each amount, then save. Changes stay on this device.'))}>{editing ? 'Save prices' : 'Edit prices'}</button>{editing && <button className="reset-button" type="button" onClick={reset}>Reset sample prices</button>}<span role="status" aria-live="polite">{status}</span></div>
        </div></div><aside className="route-note" aria-labelledby="route-title"><svg className="route-doodle" viewBox="0 0 90 55" aria-hidden="true"><path d="M4 42c16-31 25 18 39-9S66 9 86 22"/><path d="m77 13 10 9-12 4"/></svg><p className="kicker dark">THE NEIGHBORHOOD LOOP</p><h3 id="route-title">Along our<br/>delivery route.</h3><p className="route-copy">We bring the good stuff to nearby neighbors.</p><ul className="route-list"><li><span>01</span> Mapleton</li><li><span>02</span> Cedar Grove</li><li><span>03</span> Northfield</li></ul><p className="route-foot">Sample delivery areas · ask us about your address.</p></aside></div>
      </section>
      <section className="contact-strip"><div className="contact-seal" aria-hidden="true"><svg viewBox="0 0 60 60"><path d="M30 52V20m0 15C14 35 10 23 11 12c12 0 20 7 19 23Zm0-7c0-12 8-20 21-21 1 13-6 22-21 24"/></svg></div><div><p className="kicker dark">A QUESTION? A CRAVING?</p><h2>Let’s talk <em>fresh.</em></h2></div><a className="call-button" href="tel:+15550140286">Call the farm <span aria-hidden="true">↗</span></a></section>
    </main>
    <footer><a className="footer-brand" href="#home">GREEN ACRES</a><span>Good things grow here.</span><span className="sample-contact">Sample contact · <a href="tel:+15550140286">(555) 014-0286</a></span>{installPrompt && !installed && <button className="install-button" type="button" onClick={() => void install()}>Install board</button>}<span className={`offline-status ${online ? '' : 'is-offline'}`} role="status" aria-live="polite">{online ? 'Online' : 'Offline · saved board available'}</span></footer>
  </>;
}
function validPrice(value: string) { const cleaned = value.trim().replace(/^\$/, ''); return /^\d{1,4}(?:\.\d{1,2})?$/.test(cleaned) ? `$${Number(cleaned).toFixed(2)}` : null; }

createRoot(document.getElementById('root')!).render(<App/>);
