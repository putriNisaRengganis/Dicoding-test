'use client';

import { useEffect, useState } from 'react';
import api from '../lib/axios';
import Link from 'next/link';

interface Vacancy {
  id: number;
  title: string;
  company_name: string;
  location: string;
  min_salary: number;
  max_salary: number;
}

export default function Home() {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const initData = async () => {
      // 1. Ambil data lowongan (Terpisah agar jika auth gagal, list tetap muncul)
      try {
        const vacancyRes = await api.get('/vacancies');
        const actualData = vacancyRes.data.data || vacancyRes.data;
        setVacancies(Array.isArray(actualData) ? actualData : []);
      } catch (error) {
        console.error('Gagal mengambil data lowongan:', error);
      }

      // 2. Cek status login secara aman
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const userRes = await api.get('/user', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(userRes.data);
        } catch (error: any) {
          console.warn('Sesi habis atau token tidak valid.');
          if (error.response?.status === 401) {
            localStorage.removeItem('token');
            setUser(null);
          }
        }
      }
      setLoading(false);
    };

    initData();
  }, []);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      await api.post('/logout', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (err) {
      console.error("Logout error", err);
    } finally {
      localStorage.removeItem('token');
      setUser(null);
      window.location.reload();
    }
  };

  const filteredVacancies = vacancies.filter((job) => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.company_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || job.location === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="max-w-4xl mx-auto p-10 bg-white min-h-screen text-black">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
           <h1 className="text-3xl font-bold text-[#2D3E50]">Dicoding Jobs 🚀</h1>
           <p className="text-gray-500 text-sm mt-1">Temukan karier impianmu hari ini.</p>
        </div>
        
        <div className="flex items-center gap-3">
          {user ? (
            <>
              {user.role === 'employer' && (
                <Link 
                  href="/employer/dashboard" 
                  className="px-4 py-2 border border-[#2D3E50] text-[#2D3E50] hover:bg-gray-50 rounded-xl text-sm font-bold transition"
                >
                  Dashboard Saya
                </Link>
              )}
              <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-2xl border border-gray-100">
                <span className="text-sm font-medium text-gray-600 pl-2">
                  Halo, <span className="text-blue-600 font-bold">{user.name}</span>
                </span>
                <button 
                  onClick={handleLogout}
                  className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold transition"
                >
                  Keluar
                </button>
              </div>
            </>
          ) : (
            <Link 
              href="/auth" 
              className="px-6 py-2.5 bg-[#2D3E50] hover:bg-black text-white rounded-xl text-sm font-bold shadow-lg transition"
            >
              Masuk Ke Akun
            </Link>
          )}
        </div>
      </div>

      <hr className="mb-8 border-gray-100" />

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Cari posisi atau perusahaan..."
            className="w-full px-5 py-3 border rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-black bg-gray-50 shadow-sm transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 overflow-x-auto items-center pb-2 md:pb-0">
          {['Semua', 'Jakarta Selatan', 'Bandung', 'Remote'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shadow-sm border ${
                selectedCategory === cat 
                  ? 'bg-blue-600 text-white border-blue-600' 
                  : 'bg-white text-gray-500 border-gray-100 hover:border-blue-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Job List */}
      {loading ? (
        <div className="flex flex-col items-center py-20">
            <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="text-gray-400 mt-4 font-medium italic">Menghubungkan ke Dicoding Jobs...</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredVacancies.length > 0 ? (
            filteredVacancies.map((job) => (
              <Link href={`/vacancies/${job.id}`} key={job.id} className="block group">
                <div className="p-8 border border-gray-100 rounded-2xl shadow-sm bg-white transition-all duration-300 group-hover:shadow-xl group-hover:shadow-blue-900/5 group-hover:border-blue-400">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-2xl font-bold text-[#2D3E50] group-hover:text-blue-600">
                      {job.title}
                    </h2>
                    <span className="text-xs font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded-md">Full Time</span>
                  </div>
                  <p className="text-blue-600 font-semibold text-lg">{job.company_name}</p>
                  <p className="text-gray-400 text-sm flex items-center mt-1">
                    <span className="mr-1 text-gray-300">📍</span> {job.location}
                  </p>
                  
                  <div className="mt-6 flex justify-between items-center">
                    <div className="text-green-700 font-black text-xl">
                      IDR {job.min_salary?.toLocaleString()} - {job.max_salary?.toLocaleString()}
                    </div>
                    <div className="text-sm text-blue-600 font-bold opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all">
                      Lihat Detail &rarr;
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
              <p className="text-gray-600 font-bold text-lg">Belum ada lowongan yang tersedia.</p>
            </div>
          )}
        </div>
      )}
    </main>
  );
}