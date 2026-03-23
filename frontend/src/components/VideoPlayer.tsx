import { useEffect, useRef, useState } from 'react';
import YouTube from 'react-youtube';

interface VideoPlayerProps {
  videoId: string;
  youtubeId: string;
  initialPosition: number;
  onProgress: (position: number, isCompleted: boolean) => void;
  onEnded: () => void;
}

export default function VideoPlayer({ videoId, youtubeId, initialPosition, onProgress, onEnded }: VideoPlayerProps) {
  const playerRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isReady && playerRef.current) {
      interval = setInterval(async () => {
        try {
          const currentTime = await playerRef.current.getCurrentTime();
          const duration = await playerRef.current.getDuration();
          if (currentTime > 0 && duration > 0) {
            // we consider it completed if > 95% is watched
            const completed = (currentTime / duration) > 0.95;
            onProgress(Math.floor(currentTime), completed);
          }
        } catch(e) {}
      }, 5000); // sync every 5 seconds
    }
    return () => clearInterval(interval);
  }, [isReady, onProgress]);

  const onReady = (event: any) => {
    playerRef.current = event.target;
    setIsReady(true);
    if (initialPosition > 0) {
      event.target.seekTo(initialPosition);
    }
  };

  const handleEnd = () => {
    onProgress(0, true);
    onEnded();
  };

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      modestbranding: 1,
      rel: 0,
    },
  };

  return (
    <div className="w-full h-full bg-black rounded-2xl overflow-hidden shadow-2xl relative aspect-video border border-neutral-800">
      <YouTube 
        videoId={youtubeId} 
        opts={opts} 
        onReady={onReady}
        onEnd={handleEnd}
        className="absolute inset-0 w-full h-full [&>iframe]:w-full [&>iframe]:h-full"
      />
    </div>
  );
}
