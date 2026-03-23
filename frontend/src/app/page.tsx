"use client";

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/subjects');
    }
  }, [user, loading, router]);

  if (loading) return (
    <div className="min-h-screen grid flex-1 place-items-center">
      <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>

      <div className="z-10 text-center">
        <h1 className="text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-blue-400 to-indigo-500 text-transparent bg-clip-text">
          Next-Gen Learning
        </h1>
        <p className="text-xl text-neutral-400 mb-10 max-w-xl mx-auto">
          Unlock your potential with our beautifully crafted, highly interactive learning management system.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/login" className="px-8 py-4 bg-white text-neutral-900 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-all transform hover:scale-105 rounded-xl font-semibold">
            Log In
          </Link>
          <Link href="/register" className="px-8 py-4 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 hover:border-neutral-500 transition-all rounded-xl font-semibold text-neutral-100">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
}
