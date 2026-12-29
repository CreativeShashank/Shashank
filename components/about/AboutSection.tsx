'use client';

import { motion } from 'framer-motion';

const highlights = [
  'Creative Direction & Visual Storytelling',
  'Video Editing & Post-Production',
  'Team Leadership & Creative Mentorship',
  'Commercial Ads & Brand Campaigns',
  'Social Media Reels & Digital Content',
  'Production Planning & Shoot Management',
];

export default function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-inner">
        <motion.div className="about-portrait" initial={{ opacity: 0, x: -28 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <img src="/founder.jpg" alt="Shashank Keshari, Founder and CEO of Monvellie Entertainment" />
        </motion.div>
        <div className="about-copy">
          <motion.p className="about-kicker" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>My own brand · Monvellie Entertainment</motion.p>
          <motion.h2 id="about-title" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>About <em>me</em></motion.h2>
          <motion.p className="about-role" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>Founder &amp; CEO · Creative Head &amp; Senior Video Editor</motion.p>
          <motion.p className="about-text" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>I’m Shashank Keshari, a Creative Head and Senior Video Editor with 8+ years of experience leading creative teams and producing high-impact visual content for digital and commercial platforms.</motion.p>
          <motion.p className="about-text" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.08 }}>From storytelling and motion graphics to production planning and post-production, I turn ideas into compelling visual stories for brands across India, the USA and Canada.</motion.p>
          <div className="about-highlights">
            {highlights.map((item, index) => <motion.div className="about-highlight" key={item} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><span>{String(index + 1).padStart(2, '0')}</span>{item}</motion.div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
