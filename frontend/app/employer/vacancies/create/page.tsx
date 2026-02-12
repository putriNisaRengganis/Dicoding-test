'use client';

import { useState } from 'react';
import api from '@/lib/axios';
import { useRouter } from 'next/navigation';

export default function CreateVacancy() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    position: '',
    company_name: '', // Sekarang string kosong agar bisa diisi manual
    description: '',
    location: '',
    work_type: 'wfo',
    employment_type: 'full-time',
    status: 'open',
    candidates_needed: 1,
    active_until: '',
    is_remote: false,
    min_salary: '',
    max_salary: '',
    show_salary: true,
    min_experience: 'Lulusan Baru'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        candidates_needed: Number(formData.candidates_needed),
        min_salary: Number(formData.min_salary),
        max_salary: Number(formData.max_salary),
      };

      await api.post('/vacancies', payload);
      alert('Lowongan Berhasil Terbit!');
      router.push('/employer/dashboard');
    } catch (err: any) {
      alert('Gagal: ' + (err.response?.data?.message || 'Periksa kembali inputan Anda'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#2D3E50]">
      {/* Hero Section Figma */}
      <div className="bg-[#1A2531] pt-16 pb-32 px-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Buat lowongan pekerjaan</h1>
            <p className="text-gray-400 text-sm max-w-md">
              Lengkapi detail di bawah untuk menemukan talenta terbaik bagi perusahaan Anda.
            </p>
          </div>
          <div className="w-12 h-12 rounded-full bg-gray-600 border-2 border-white/20 overflow-hidden">
            <img src="https://ui-avatars.com/api/?name=Admin" alt="User" />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-20 pb-20">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 md:p-12 space-y-10">
          
          {/* SEKSI 1: INFORMASI UTAMA */}
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold block">Judul lowongan <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Contoh: Android Native Developer" 
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                  onChange={(e) => setFormData({...formData, title: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold block">Nama Perusahaan <span className="text-red-500">*</span></label>
                <input type="text" placeholder="Contoh: PT Maju Jaya" 
                  className="w-full p-3 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                  onChange={(e) => setFormData({...formData, company_name: e.target.value})} required />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold block">Posisi Spesifik <span className="text-red-500">*</span></label>
              <input type="text" placeholder="Contoh: Senior Mobile Engineer" 
                className="w-full p-3 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white outline-none"
                onChange={(e) => setFormData({...formData, position: e.target.value})} required />
            </div>
          </div>

          {/* SEKSI 2: DESKRIPSI */}
          <div className="space-y-2">
            <label className="text-sm font-bold block">Deskripsi <span className="text-red-500">*</span></label>
            <div className="border border-gray-200 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-blue-500">
              <div className="bg-gray-50 border-b p-2 flex gap-4 text-gray-400 text-xs font-serif">
                <span className="font-bold px-1 cursor-default">B</span>
                <span className="italic px-1 cursor-default">I</span>
                <span className="underline px-1 cursor-default">U</span>
              </div>
              <textarea rows={8} className="w-full p-4 text-sm outline-none resize-none"
                placeholder="Tuliskan Deskripsi, Tanggung Jawab, dan Persyaratan..."
                onChange={(e) => setFormData({...formData, description: e.target.value})} required />
            </div>
          </div>

          {/* SEKSI 3: PENGATURAN KERJA */}
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="text-sm font-bold block">Tipe pekerjaan <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-2 gap-3">
                {['full-time', 'part-time', 'contract', 'internship'].map((type) => (
                  <label key={type} className="flex items-center gap-2 text-sm capitalize cursor-pointer">
                    <input type="radio" name="employment_type" value={type} 
                      checked={formData.employment_type === type}
                      onChange={(e) => setFormData({...formData, employment_type: e.target.value})} 
                      className="accent-[#2D3E50]" />
                    {type.replace('-', ' ')}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold block">Lokasi & Metode</label>
              <div className="flex gap-4">
                <input type="text" placeholder="Kota" className="flex-1 p-3 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none"
                  onChange={(e) => setFormData({...formData, location: e.target.value})} required />
                <select className="w-1/3 p-3 border border-gray-200 rounded-lg text-sm bg-gray-50"
                  onChange={(e) => setFormData({...formData, work_type: e.target.value})}>
                  <option value="wfo">WFO</option>
                  <option value="wfh">WFH</option>
                  <option value="hybrid">Hybrid</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" checked={formData.is_remote}
                  onChange={(e) => setFormData({...formData, is_remote: e.target.checked})} className="accent-[#2D3E50]" />
                Lowongan ini bisa dikerjakan secara Remote
              </label>
            </div>
          </div>

          {/* SEKSI 4: GAJI & DETAIL LAINNYA */}
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold block">Rentang gaji per bulan <span className="text-red-500">*</span></label>
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-3 text-xs text-gray-400 font-bold">Rp</span>
                  <input type="number" placeholder="Min" className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none"
                    onChange={(e) => setFormData({...formData, min_salary: e.target.value})} required />
                </div>
                <span className="text-gray-300">-</span>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-3 text-xs text-gray-400 font-bold">Rp</span>
                  <input type="number" placeholder="Max" className="w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg text-sm bg-gray-50 outline-none"
                    onChange={(e) => setFormData({...formData, max_salary: e.target.value})} required />
                </div>
                <label className="flex items-center gap-2 text-xs whitespace-nowrap cursor-pointer">
                   <input type="checkbox" checked={formData.show_salary} 
                    onChange={(e) => setFormData({...formData, show_salary: e.target.checked})} />
                   Tampilkan
                </label>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-4 border-t border-gray-100">
              <div className="space-y-2">
                <label className="text-sm font-bold block">Minimal Pengalaman</label>
                <select className="w-full p-3 border border-gray-200 rounded-lg text-sm bg-gray-50"
                  onChange={(e) => setFormData({...formData, min_experience: e.target.value})}>
                  <option value="Lulusan Baru">Lulusan Baru</option>
                  <option value="1-3 tahun">1-3 tahun</option>
                  <option value="3-5 tahun">3-5 tahun</option>
                  <option value="5+ tahun">5+ tahun</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold block">Jumlah Kandidat</label>
                <input type="number" className="w-full p-3 border border-gray-200 rounded-lg text-sm bg-gray-50"
                  value={formData.candidates_needed} onChange={(e) => setFormData({...formData, candidates_needed: Number(e.target.value)})} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold block">Aktif Hingga <span className="text-red-500">*</span></label>
                <input type="date" className="w-full p-3 border border-gray-200 rounded-lg text-sm bg-gray-50"
                  onChange={(e) => setFormData({...formData, active_until: e.target.value})} required />
              </div>
            </div>
          </div>

          {/* TOMBOL AKSI */}
          <div className="flex gap-4 pt-6">
            <button type="submit" disabled={loading}
              className="bg-[#2D3E50] text-white px-10 py-3 rounded-lg font-bold text-sm shadow-md hover:bg-black transition-all">
              {loading ? 'Memproses...' : 'Buat lowongan'}
            </button>
            <button type="button" onClick={() => router.back()}
              className="text-[#2D3E50] border border-gray-300 px-10 py-3 rounded-lg font-bold text-sm hover:bg-gray-50">
              Batal
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}