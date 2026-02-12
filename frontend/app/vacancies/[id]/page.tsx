'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import api from '@/lib/axios';
import Link from 'next/link';

export default function VacancyDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [vacancy, setVacancy] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Ambil detail lowongan
        const res = await api.get(`/vacancies/${id}`);
        setVacancy(res.data.data || res.data);

        // 2. Cek user (Ambil token untuk autentikasi)
        const token = localStorage.getItem('token');
        if (token) {
          const userRes = await api.get('/user', {
            headers: { Authorization: `Bearer ${token}` }
          });
          setUser(userRes.data);
        }
      } catch (err) {
        console.log("Mode tamu: User tidak terautentikasi atau data tidak ditemukan");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleApply = async () => {
    if (!user) {
      alert("Kamu harus login dulu untuk melamar!");
      router.push('/auth');
      return;
    }

    // Proteksi tambahan di sisi client
    if (user.role === 'employer') {
      alert("Employer tidak dapat melamar pekerjaan.");
      return;
    }

    setApplying(true);
    try {
      await api.post('/applications', {
        vacancy_id: id
      });
      alert("Lamaran berhasil dikirim! Semoga sukses 🚀");
    } catch (err: any) {
      alert(err.response?.data?.message || "Gagal mengirim lamaran.");
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <p className="text-center py-20 text-black">Memuat detail...</p>;
  if (!vacancy) return <p className="text-center py-20 text-black">Lowongan tidak ditemukan.</p>;

  return (
    <main className="max-w-3xl mx-auto p-10 bg-white min-h-screen text-black font-sans">
      <Link href="/" className="text-blue-600 hover:underline mb-6 inline-block font-medium">
        ← Kembali ke Daftar
      </Link>
      
      <div className="border border-gray-100 rounded-2xl p-8 shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">{vacancy.title}</h1>
            <p className="text-xl text-blue-600 font-bold">{vacancy.company_name}</p>
          </div>
          {/* Badge Status */}
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${vacancy.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {vacancy.status === 'open' ? 'Aktif' : 'Tutup'}
          </span>
        </div>
        
        <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-8">
          <span className="bg-gray-100 px-4 py-2 rounded-lg flex items-center gap-1">
             📍 {vacancy.location}
          </span>
          <span className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-bold border border-blue-100">
             💰 Rp {vacancy.min_salary?.toLocaleString()} - {vacancy.max_salary?.toLocaleString()}
          </span>
          <span className="bg-purple-50 text-purple-700 px-4 py-2 rounded-lg font-bold border border-purple-100">
             💼 {vacancy.employment_type}
          </span>
        </div>

        <div className="border-t border-gray-100 pt-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Deskripsi Pekerjaan:</h3>
          <p className="text-gray-700 leading-relaxed mb-10 whitespace-pre-line">
            {vacancy.description || "Tidak ada deskripsi tersedia untuk posisi ini."}
          </p>

          {/* LOGIKA TOMBOL BERDASARKAN ROLE */}
          {user?.role === 'employer' ? (
            // JIKA USER ADALAH EMPLOYER
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-yellow-800 text-sm">
                <strong>Info:</strong> Anda masuk sebagai Employer. 
              </div>
              {/* Jika ini lowongan miliknya, tampilkan tombol Edit */}
              {user.id === vacancy.user_id && (
                <button
                  onClick={() => router.push(`/employer/vacancies/edit/${vacancy.id}`)}
                  className="w-full py-4 rounded-xl font-bold text-white bg-gray-800 hover:bg-black transition shadow-md"
                >
                  Kelola & Edit Lowongan
                </button>
              )}
              <button
                onClick={() => router.push('/employer/dashboard')}
                className="w-full py-4 rounded-xl font-bold text-gray-700 border border-gray-300 hover:bg-gray-50 transition"
              >
                Kembali ke Dashboard
              </button>
            </div>
          ) : (
            // JIKA USER ADALAH PELAMAR ATAU GUEST
            <button
              onClick={handleApply}
              disabled={applying}
              className={`w-full py-4 rounded-xl font-bold text-white transition-all shadow-md active:scale-95 ${
                applying ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {applying ? 'Sedang Mengirim Lamaran...' : 'Lamar Pekerjaan Sekarang'}
            </button>
          )}
        </div>
      </div>
    </main>
  );
};