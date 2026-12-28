import './drive-player.css';

export default function DrivePlayer({ id, title }: { id: string; title: string }) {
  const url = `https://drive.google.com/file/d/${id}`;
  return (
    <div className="drive-player">
      <iframe
        src={`${url}/preview`}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
      />
      <a href={`${url}/view`} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title} in Drive`}>
        Open in Drive ↗
      </a>
    </div>
  );
}
