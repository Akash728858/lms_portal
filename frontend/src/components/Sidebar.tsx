import Link from 'next/link';
import { CheckCircle2, Circle, Lock } from 'lucide-react';

interface SidebarProps {
  subject: any;
  currentVideoId: string;
  progressMap: Record<string, boolean>; // map of videoId -> completed
  onNavClick: (videoId: string, disabled: boolean) => void;
}

export default function Sidebar({ subject, currentVideoId, progressMap, onNavClick }: SidebarProps) {
  if (!subject) return <div className="w-80 border-r border-neutral-800 bg-neutral-900 p-6">Loading...</div>;

  return (
    <div className="w-80 h-full border-r border-neutral-800 bg-neutral-900 flex flex-col overflow-y-auto hidden md:flex">
      <div className="p-6 border-b border-neutral-800 sticky top-0 bg-neutral-900/90 backdrop-blur z-10">
        <Link href="/subjects" className="text-sm text-neutral-400 hover:text-white mb-2 inline-block">← Back to Subjects</Link>
        <h2 className="text-xl font-bold text-white">{subject.title}</h2>
      </div>

      <div className="flex-1 p-4">
        {subject.sections?.map((section: any) => (
          <div key={section.id} className="mb-6">
            <h3 className="text-sm font-bold text-neutral-500 uppercase tracking-wider mb-3 px-2">
              {section.title}
            </h3>
            <div className="space-y-1">
              {section.videos?.map((video: any) => {
                const isActive = video.id === currentVideoId;
                const isCompleted = progressMap[video.id];
                
                // A video is locked if it has a previous video AND that previous video is NOT completed
                const isLocked = video.previous_video_id && !progressMap[video.previous_video_id];

                return (
                  <button
                    key={video.id}
                    onClick={() => onNavClick(video.id, isLocked)}
                    disabled={isLocked}
                    className={`w-full text-left px-3 py-3 rounded-xl flex items-start gap-3 transition-colors ${
                      isActive 
                        ? 'bg-blue-600/10 text-blue-400' 
                        : isLocked 
                          ? 'opacity-50 cursor-not-allowed text-neutral-500' 
                          : 'hover:bg-neutral-800 text-neutral-300'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isLocked ? (
                        <Lock size={16} className="text-neutral-600" />
                      ) : isCompleted ? (
                        <CheckCircle2 size={16} className="text-green-500" />
                      ) : (
                        <Circle size={16} className={isActive ? "text-blue-500" : "text-neutral-500"} />
                      )}
                    </div>
                    <div>
                      <div className={`font-medium text-sm leading-tight ${isActive ? 'text-blue-400' : isLocked ? 'text-neutral-500' : 'text-neutral-200'}`}>
                        {video.title}
                      </div>
                      <div className="text-xs mt-1 opacity-60">
                        {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, '0')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
