'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';

export default function PublicVacancies() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get('/vacancies');
        setJobs(Array.isArray(res.data) ? res.data : res.data.data || []);
      } catch (err) {
        console.error("Gagal mengambil lowongan", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  if (loading) return <div className="p-20 text-center font-bold">Memuat daftar lowongan...</div>;

  return (
    <main className="min-h-screen bg-[#F8F9FA]">
      {/* Navbar Minimalis sesuai Dashboard */}
      <nav className="bg-white border-b px-8 py-4 flex gap-8">
        <div className="font-bold text-xl flex items-center gap-2">
           <div className="bg-[#2D3E50] text-white px-2 py-0.5 rounded">9</div> Jobs
        </div>
        <div className="flex gap-6 text-sm items-center">
          <Link href="/vacancies" className="font-bold border-b-2 border-black pb-1">Lowongan Kerja</Link>
          <Link href="/employer/dashboard" className="text-gray-500 hover:text-black">Dashboard</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto py-12 px-6">
        <h1 className="text-2xl font-bold mb-8">Semua Lowongan Kerja</h1>
        
        <div className="grid gap-4">
          {jobs.map((job: any) => (
            <Link href={`/vacancies/${job.id}`} key={job.id}>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:border-[#2D3E50] transition-all flex gap-6">
                <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center font-bold text-[#2D3E50]">
                  {job.company_name?.charAt(0) || 'J'}
                </div>
                <div>
                  <h2 className="font-bold text-lg">{job.title}</h2>
                  <p className="text-blue-600 text-sm mb-2">{job.company_name}</p>
                  <div className="flex gap-4 text-xs text-gray-400">
                    <span>📍 {job.location}</span>
                    <span>💼 {job.employment_type}</span>
                    <span>💰 {job.show_salary ? `Rp ${job.min_salary?.toLocaleString()}` : 'Gaji Rahasia'}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}