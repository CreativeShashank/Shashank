import { Linkedin, Instagram, Facebook } from 'lucide-react';

export default function SocialLinks() {
  return (
    <nav className="social-chips" aria-label="Social profiles">
      <a href="https://www.linkedin.com/in/shashank-kesharwani-2603b4175/" target="_blank" rel="noopener noreferrer">
        <Linkedin size={12} />LinkedIn
      </a>
      <a href="https://www.instagram.com/shanky_create?utm_source=qr&gwpx=MThhZmN6N2YxeDZsdg==" target="_blank" rel="noopener noreferrer">
        <Instagram size={12} />Instagram
      </a>
      <a href="https://www.facebook.com/share/1Fj816pQmp/" target="_blank" rel="noopener noreferrer">
        <Facebook size={12} />Facebook
      </a>
    </nav>
  );
}
