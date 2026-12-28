'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { Play, X } from 'lucide-react';
import Image from 'next/image';
import type { Film } from '@/data/site';

export default function VideoCard({ film }: { film: Film }) {

  return (
    <Dialog.Root>
      <Dialog.Trigger
        className={'wall-card ' + (film.portrait ? 'portrait' : 'landscape')}
        aria-label={'Watch: ' + film.title}
      >
        <Image src={`/work/${film.id}.jpg`} alt="" fill unoptimized />
        <span className="wall-card-hover">
          <span>
            <Play size={24} fill="currentColor" />
          </span>
          <strong>{film.title}</strong>
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className={'dialog-content wall-dialog ' + (film.portrait ? 'portrait-dialog' : '')}>
          <Dialog.Close className="icon-button close" aria-label="Close video">
            <X />
          </Dialog.Close>
          <Dialog.Title>{film.title}</Dialog.Title>
          <Dialog.Description className="wall-description">
            A piece from my portfolio — shot and edited by me.
          </Dialog.Description>
          <iframe
            src={`https://drive.google.com/file/d/${film.id}/preview`}
            title={film.title}
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
