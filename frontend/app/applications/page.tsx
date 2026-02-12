'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import Link from 'next/link';

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // Mengambil data lamaran milik user yang sedang login
        const res = await api.get('/applications');
        // Sesuaikan dengan struktur data Laravel (biasanya res.data.data)
        setApps(res.data.data || res.data);
      } catch (err) {
        console.error("Gagal memuat lamaran:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  return (
    <main className="max-w-4xl mx-auto p-6 md:p-12 bg-gray-50 min-h-screen text-black">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">Lamaran Saya</h1>
          <p className="text-gray-500">Pantau status lamaran kerja kamu di sini.</p>
        </div>
        <Link href="/" className="text-blue-600 font-bold hover:underline">
          ← Cari Lowongan Lagi
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-20">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-500 font-medium">Mengambil riwayat lamaran...</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {apps.length === 0 ? (
            <div className="bg-white p-12 rounded-3xl border border-dashed border-gray-200 text-center">
              <p className="text-gray-500 text-lg">Kamu belum melamar pekerjaan apapun.</p>
              <Link href="/" className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-xl font-bold">
                Mulai Cari Kerja
              </Link>
            </div>
          ) : (
            apps.map((app: any) => (
              <div key={app.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{app.vacancy?.title || 'Posisi Tidak Diketahui'}</h3>
                  <p className="text-blue-600 font-semibold">{app.vacancy?.company_name || 'Perusahaan Unknown'}</p>
                  <div className="flex gap-3 mt-2 text-xs text-gray-400">
                    <span>📅 Melamar pada: {new Date(app.created_at).toLocaleDateString('id-ID')}</span>
                    <span>📍 {app.vacancy?.location}</span>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    app.status === 'accepted' ? 'bg-green-100 text-green-700' :
                    app.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {app.status || 'Pending'}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </main>
  );
}