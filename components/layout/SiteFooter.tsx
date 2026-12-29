import SocialLinks from './SocialLinks';
import './site-footer.css';
import Image from 'next/image';
import logo from './shashank.png';
import { BRAND } from '@/data/brand';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="wordmark" href="#">
        <Image src={logo} alt={BRAND.name} sizes="256px" style={{ width: "min(256px, 80vw)", height: "auto" }} />
      </a>
      <span>Freelance video editor &amp; videographer.</span>
      <SocialLinks />
      <a className="footer-cv" href="/shashank-keshari-cv.pdf" download>Download Shashank CV <span aria-hidden="true">↗</span></a>
      <div>
        <a href="#work">Work</a>
        <a href="#process">Process</a>
        <a href="#booking">Contact</a>
        <span>© {new Date().getFullYear()} {BRAND.name}</span>
      </div>
    </footer>
  );
}
