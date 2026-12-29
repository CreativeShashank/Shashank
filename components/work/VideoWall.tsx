'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Clapperboard, Folder, Images, Layers, Play } from 'lucide-react';
import DrivePlayer from '../DrivePlayer';
import Laptop from './Laptop';
import BenefitsOverlay from './BenefitsOverlay';
import { films } from '@/data/site';
import catalogue from '@/data/portfolio.json';
import './video-wall.css';
import './editor.css';

const categories = ['Behind the scene', 'Wedding Highlights', 'Brands', 'Photoshoots',
  'AI Generative Storytelling', 'Avatar', 'Graphic Design', 'Motion Graphic',
  'Documentary', 'Showreel', 'Social Media', 'Commercial'];
const order = [-1, 4, 5, 0, 2, 11, 8, 6, 7, 3, 9, 10, 1];
const labels = new Map(films.map(f => [f.id, f.title]));
const library = catalogue.map(f => ({ ...f, title: labels.get(f.id) || f.title }));
const brands = [...new Set(library.map(f => f.brand).filter(Boolean))].sort();
const duration = (s: number) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

export default function VideoWall() {
  const [category, setCategory] = useState(-1);
  const [brand, setBrand] = useState('');
  const [selected, setSelected] = useState('');
  const [revision, setRevision] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const clips = library.filter(f => (category === -1 || f.category === category) && (!brand || f.brand === brand));
  const current = clips.find(f => f.id === selected) || clips[0] || library[0];

  function choose(group: number, company = '') {
    setCategory(group);
    setBrand(company);
    setSelected('');
    setRevision(r => r + 1);
    strip.current?.scrollTo({ left: 0 });
  }

  function move(direction: number) {
    const row = strip.current;
    if (row) row.scrollBy({ left: direction * row.clientWidth * .85, behavior: 'smooth' });
  }

  return (
    <section id="work" className="video-wall" aria-label="Video portfolio">
      <Laptop>
        <div className="edit-suite">
          <header className="edit-bar">
            <span aria-hidden="true" className="edit-lights"><i /><i /><i /></span>
            <h2><Clapperboard size={17} /> Shashank’s editing room</h2>
            <span>{library.length} videos</span>
          </header>
          <div className="edit-desk">
            <nav className="edit-library" aria-label="Portfolio categories">
              {order.map(n => {
                const name = categories[n] || 'All videos';
                if (n === 3) return (
                  <a key={n} href="#photos">
                    <Images />{name}
                  </a>
                );
                if (n === 6) return (
                  <button key={n} aria-pressed={category === n} onClick={() => choose(n)}>
                    <Layers />{name}<small>Open</small>
                  </button>
                );
                return (
                  <button key={n} aria-pressed={category === n} onClick={() => choose(n)}>
                    {n === -1 ? <Clapperboard /> : <Folder />}{name}
                    <small>{n === -1 ? library.length : library.filter(f => f.category === n).length}</small>
                  </button>
                );
              })}
            </nav>
            <div className="edit-monitor">
              {category === 6 ? (
                <iframe
                  className="graphic-design-drive"
                  title="Graphic Design portfolio"
                  src="https://drive.google.com/embeddedfolderview?id=1GR3nuC2lQBfYMq2G4alG8RVxLniCf5PE#grid"
                />
              ) : (
                <>
              <div className="edit-caption" aria-live="polite">
                <span>{current.brand || categories[current.category]}</span>
                <strong>{current.title}</strong>
              </div>
              <DrivePlayer key={current.id + revision} id={current.id} title={current.title} startOnOpen={!!selected} />
                </>
              )}
            </div>
          </div>
          <div className="edit-tools">
            <strong>{categories[category] || 'All videos'}</strong>
            {category === 2 && (
              <select aria-label="Filter by brand" value={brand} onChange={e => choose(2, e.target.value)}>
                <option value="">All brands</option>
                {brands.map(b => <option key={b}>{b}</option>)}
              </select>
            )}
            <small>{clips.findIndex(f => f.id === current.id) + 1} / {clips.length}</small>
            <button onClick={() => move(-1)} aria-label="Previous clips"><ChevronLeft /></button>
            <button onClick={() => move(1)} aria-label="Next clips"><ChevronRight /></button>
          </div>
          <div className="edit-strip" ref={strip}>
            {clips.map(f => (
              <button key={f.id} aria-label={'Play ' + f.title} aria-pressed={current.id === f.id}
                title={f.title} onClick={() => { setSelected(f.id); setRevision(r => r + 1); }}>
                <Image unoptimized width={160} height={90} src={`/work/${f.id}.jpg`} alt="" />
                <Play size={16} fill="white" />
                <time>{duration(f.seconds)}</time>
                <span>{f.title}</span>
              </button>
            ))}
          </div>
        </div>
      </Laptop>
      <BenefitsOverlay />
    </section>
  );
}
