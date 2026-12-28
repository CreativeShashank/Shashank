import './brand-strip.css';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useState } from 'react';

const featured = [
  ['KFC', 'kfc.com.png'],
  ['Abharan', 'abharan.com.png'],
  ['Flipkart', 'flipkart.com.png'],
  ['Astrotalk', 'astrotalk.com.png'],
  ['McDonald’s', 'mcdonalds.com.png'],
];

const brands = [
  ['Shemaroo', ''],
  ['Airtel', 'airtel.in.png'],
  ['Swiggy', 'swiggy.com.png'],
  ['Jeevansathi', 'jeevansathi.com.jpg'],
  ['Zivame', 'zivame.com.png'],
  ['vivo', 'vivo.com.png'],
  ['Meesho', 'meesho.com.png'],
  ['Shaadi.com', 'shaadi.com.png'],
  ['Organic B', 'organicb.in.png'],
  ['WCL League', 'wclcricket.com.png'],
  ['M3M', 'm3mindia.com.png'],
  ['Ai+', 'aiplusstore.com.png'],
  ['Man Wardrobe', ''],
  ['Salavon Sentir', ''],
  ['Rastoghi Handicrafts', ''],
  ['Hilal International', ''],
];

export default function BrandStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="brand-strip" aria-label="Selected clients">
      <ul className="featured-brands" aria-label="Featured clients">
        {featured.map(([name, icon]) => (
          <li key={name}>
            <Image src={`/brands/${icon}`} alt="" width={42} height={42} unoptimized />
            {name}
          </li>
        ))}
      </ul>
      <h2>Worked with <strong>50+ brands</strong></h2>
      <div className="brand-window" tabIndex={0} aria-label="Client logos">
        <div className="brand-track" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {brands.map(([name, icon]) => (
                <li key={name}>
                  {icon && <Image src={`/brands/${icon}`} alt="" width={28} height={28} unoptimized />}
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <button type="button" aria-label={paused ? 'Play brand strip' : 'Pause brand strip'} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={14} /> : <Pause size={14} />}
      </button>
    </section>
  );
}
