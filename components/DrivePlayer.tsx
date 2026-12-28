'use client';

import { Play } from 'lucide-react';
import { useCallback, useState } from 'react';
import { driveVideoUrl } from '@/data/drive';
import './drive-player.css';

type Props = { id: string; title: string; startOnOpen?: boolean; preload?: 'metadata' | 'none' };

export default function DrivePlayer({ id, title, startOnOpen = false, preload = 'none' }: Props) {
  const [fallback, setFallback] = useState(false);
  const [started, setStarted] = useState(startOnOpen);
  const url = `https://drive.google.com/file/d/${id}`;
  const start = useCallback((video: HTMLVideoElement | null) => {
    if (!video || !startOnOpen) return;
    // Start during the card's click, before a mobile browser loses user activation.
    video.play().catch(error => {
      if (error.name === 'NotAllowedError') {
        video.muted = true;
        video.play().catch(() => { /* Native controls remain available. */ });
      }
    });
  }, [startOnOpen]);

  return (
    <div className="drive-player">
      {fallback ? (
        <iframe src={`${url}/preview`} title={title} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <video
          ref={start}
          aria-label={title}
          src={driveVideoUrl(id)}
          poster={`/work/${id}.jpg`}
          controls={started}
          onPlaying={() => setStarted(true)}
          playsInline
          preload={startOnOpen ? 'auto' : preload}
          onError={() => setFallback(true)}
        />
      )}
      {!fallback && !started && (
        <button
          className="drive-start"
          aria-label={`Play ${title}`}
          onClick={event => {
            const video = event.currentTarget.parentElement?.querySelector('video');
            if (!video) return;
            setStarted(true);
            video.play().catch(() => setStarted(false));
          }}
        >
          <Play size={30} fill="currentColor" />
        </button>
      )}
      <a href={`${url}/view`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} in Drive`}>
        Open in Drive ↗
      </a>
    </div>
  );
}
