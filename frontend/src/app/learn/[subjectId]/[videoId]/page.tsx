"use client";

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Sidebar from '@/components/Sidebar';
import VideoPlayer from '@/components/VideoPlayer';
import { useRouter } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';

export default function LearnPage({ params }: { params: { subjectId: string, videoId: string } }) {
  const [subject, setSubject] = useState<any>(null);
  const [currentVideo, setCurrentVideo] = useState<any>(null);
  const [initialPosition, setInitialPosition] = useState(0);
  const [progressMap, setProgressMap] = useState<Record<string, boolean>>({});
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    loadData();
  }, [params.videoId]);

  const loadData = async () => {
    try {
      const [subjectRes, videoRes, progressRes] = await Promise.all([
        api.get(`/subjects/${params.subjectId}/tree`),
        api.get(`/videos/${params.videoId}`),
        api.get(`/progress/subject/${params.subjectId}`)
      ]);

      setSubject(subjectRes.data);
      setCurrentVideo(videoRes.data.video);
      setInitialPosition(videoRes.data.progress.position);

      const map: Record<string, boolean> = {};
      progressRes.data.forEach((p: any) => {
        map[p.video_id] = p.completed;
      });
      setProgressMap(map);

    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load video. It might be locked.');
    }
  };

  const handleProgress = async (position: number, isCompleted: boolean) => {
    try {
      await api.post('/progress/update', {
        video_id: params.videoId,
        position,
        completed: isCompleted
      });
      
      if (isCompleted && !progressMap[params.videoId]) {
        setProgressMap(prev => ({ ...prev, [params.videoId]: true }));
      }
    } catch (e) {
      console.error('Progress update failed', e);
    }
  };

  const handleEnded = () => {
    if (currentVideo?.next_video_id) {
      router.push(`/learn/${params.subjectId}/${currentVideo.next_video_id}`);
    }
  };

  const handleNavClick = (videoId: string, disabled: boolean) => {
    if (!disabled) {
      router.push(`/learn/${params.subjectId}/${videoId}`);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-white">
        <div className="text-red-400 mb-4 bg-red-900/20 px-6 py-4 rounded-xl border border-red-900">{error}</div>
        <button onClick={() => router.push(`/subjects`)} className="text-blue-400 hover:underline">Return to Subjects</button>
      </div>
    );
  }

  if (!currentVideo) return (
    <div className="min-h-screen grid flex-1 place-items-center bg-neutral-950">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="flex h-screen bg-neutral-950 text-white overflow-hidden relative">
      <Sidebar 
        subject={subject} 
        currentVideoId={params.videoId} 
        progressMap={progressMap}
        onNavClick={handleNavClick}
      />
      
      <main className="flex-1 overflow-y-auto p-6 md:p-10 lg:p-14 relative scroll-smooth">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-4xl mx-auto flex flex-col h-full z-10 relative">
          <div className="mb-6">
            <h1 className="text-3xl font-extrabold mb-2 text-neutral-100 tracking-tight">{currentVideo.title}</h1>
            <p className="text-neutral-500 font-medium tracking-wide">Course Material</p>
          </div>

          <div className="flex-1 min-h-[400px]">
            <VideoPlayer 
              videoId={currentVideo.id}
              youtubeId={currentVideo.youtube_id}
              initialPosition={initialPosition}
              onProgress={handleProgress}
              onEnded={handleEnded}
            />
          </div>

          <div className="mt-8 flex justify-between items-center bg-neutral-900/60 p-6 rounded-2xl border border-neutral-800 shadow-xl backdrop-blur-md">
            <div>
              <p className="text-sm text-neutral-400 uppercase tracking-wider font-semibold">Status</p>
              <p className="font-medium text-lg mt-1">
                {progressMap[currentVideo.id] ? (
                  <span className="text-green-400 flex items-center gap-2"><CheckCircle2 size={18}/> Completed</span>
                ) : (
                  <span className="text-blue-400 flex items-center gap-2 animate-pulse">In Progress...</span>
                )}
              </p>
            </div>
            {currentVideo.next_video_id && (
              <button 
                onClick={handleEnded}
                disabled={!progressMap[currentVideo.id]}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:bg-neutral-800 disabled:text-neutral-500 disabled:cursor-not-allowed rounded-xl font-medium transition-all shadow-[0_4px_14px_0_rgba(37,99,235,0.39)] disabled:shadow-none"
              >
                Next Video →
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
