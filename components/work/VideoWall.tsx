import './video-wall.css';
import VideoCard from './VideoCard';
import BenefitsOverlay from './BenefitsOverlay';
import { films } from '@/data/site';

export default function VideoWall() {
  return (
    <section className="video-wall" id="work" aria-label="Selected work">
      <div className="wall-grid">
        <div className="wall-intro">
          <h2>
            I&apos;ve shot &amp; edited
            <em>200+ videos<br />for 60+ happy clients.</em>
          </h2>
        </div>
        {films.map(film => <VideoCard key={film.id} film={film} />)}
      </div>
      <BenefitsOverlay />
    </section>
  );
}
