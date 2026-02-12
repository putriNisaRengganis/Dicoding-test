'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function EmployerDashboard() {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token'); 
      
      // DISESUAIKAN: Sekarang memanggil '/my-vacancies' sesuai route Laravel terbarumu
      const res = await api.get('/my-vacancies', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      // Memastikan data yang masuk adalah array agar tidak error .map
      setVacancies(Array.isArray(res.data) ? res.data : res.data.data || []);
    } catch (err: any) {
      console.error("Gagal load data", err);
      if (err.response?.status === 401) {
        router.push('/auth'); 
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Hapus lowongan ini?')) return;
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/vacancies/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setVacancies(vacancies.filter((v: any) => v.id !== id));
    } catch (err) {
      alert('Gagal menghapus lowongan');
    }
  };

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen font-bold text-[#2D3E50]">
      Menyinkronkan data Dicoding Jobs...
    </div>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-[#2D3E50]">
      <nav className="border-b border-gray-100 px-8 py-4 flex items-center gap-8">
        <div className="flex items-center gap-2 font-bold text-xl">
           <div className="bg-[#2D3E50] text-white px-2 py-0.5 rounded">9</div> Jobs
        </div>
        <div className="flex gap-6 text-sm font-medium text-gray-500">
          <Link href="/vacancies" className="hover:text-black">Lowongan Kerja</Link>
          <Link href="/employer/dashboard" className="text-black border-b-2 border-black pb-5 mt-1">Dashboard</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-xl font-bold">Lowongan Saya</h1>
          <Link href="/employer/vacancies/create" 
            className="bg-[#2D3E50] text-white px-5 py-2.5 rounded shadow-sm text-sm font-bold flex items-center gap-2 hover:bg-[#1a2531] transition-all">
            <span className="text-lg">+</span> Buat lowongan
          </Link>
        </div>

        <div className="space-y-6">
          {vacancies.length > 0 ? vacancies.map((job: any) => (
            <div key={job.id} className="border border-gray-100 rounded-xl p-6 flex gap-6 bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-md transition-all">
              
              <div className="w-14 h-14 bg-[#2D3E50] rounded-lg flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-xl">9</span>
              </div>

              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-lg font-bold text-[#2D3E50] leading-tight mb-2">{job.title}</h2>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-gray-400">
                      <span className="flex items-center gap-1.5">
                        📤 Dibuat: {job.created_at ? new Date(job.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
                      </span>
                      <span className="flex items-center gap-1.5">
                        🕒 Aktif hingga: {job.active_until ? new Date(job.active_until).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-'}
                      </span>
                    </div>
                  </div>
                  <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[11px] font-bold">
                    {job.applications_count || 0} Pelamar
                  </div>
                </div>

                <div className="flex gap-3 mt-5">
                 
                <Link 
                href={`/employer/vacancies/edit/${job.id}`} 
                className="btn-edit"
                  >
                  Edit
                </Link>
                  <button 
                    onClick={() => handleDelete(job.id)}
                    className="border border-[#FCE8ED] bg-[#FFF5F7] px-5 py-1.5 rounded text-[12px] font-bold text-[#E53E3E] flex items-center gap-2 hover:bg-[#fee2e2]">
                    🗑️ Hapus
                  </button>
                </div>
              </div>
            </div>
          )) : (
            <div className="text-center py-24 border-2 border-dashed border-gray-100 rounded-3xl">
              <p className="text-gray-400 font-medium italic">Belum ada lowongan. Mulai cari talenta terbaik sekarang!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}