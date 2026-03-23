"use client";

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { BookOpen, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Subject {
  id: string;
  title: string;
  description: string;
}

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loadingItems, setLoadingItems] = useState(true);
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (user) {
      loadSubjects();
    }
  }, [user, loading, router]);

  const loadSubjects = async () => {
    try {
      const res = await api.get('/subjects');
      setSubjects(res.data);
    } catch (error) {
      console.error('Failed to load subjects', error);
    } finally {
      setLoadingItems(false);
    }
  };

  const handleStartLearning = async (subjectId: string) => {
    try {
      const res = await api.get(`/videos/first/${subjectId}`);
      if (res.data && res.data.id) {
        router.push(`/learn/${subjectId}/${res.data.id}`);
      }
    } catch (error) {
      alert("This subject doesn't have any videos yet.");
    }
  };

  if (loading || loadingItems) return (
    <div className="min-h-screen grid flex-1 place-items-center bg-neutral-950">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">Your Subjects</h1>
            <p className="text-neutral-400 mt-2">Pick up where you left off or start something new.</p>
          </div>
          <button 
            onClick={logout} 
            className="flex items-center gap-2 px-4 py-2 border border-neutral-800 hover:border-neutral-600 rounded-lg text-neutral-400 hover:text-white transition-all bg-neutral-900"
          >
            <LogOut size={16} /> Logout
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map(subject => (
            <div key={subject.id} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 hover:border-blue-500/50 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.15)] group flex flex-col">
              <div className="w-12 h-12 bg-blue-600/10 text-blue-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{subject.title}</h3>
              <p className="text-neutral-400 mb-6 flex-1 line-clamp-3">{subject.description}</p>
              
              <button 
                onClick={() => handleStartLearning(subject.id)}
                className="w-full py-3 bg-neutral-800 hover:bg-blue-600 text-white rounded-xl transition-colors font-medium"
              >
                Start Learning
              </button>
            </div>
          ))}
          {subjects.length === 0 && (
            <div className="col-span-full py-20 text-center text-neutral-500 border border-neutral-800 border-dashed rounded-2xl">
              No subjects available right now.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
