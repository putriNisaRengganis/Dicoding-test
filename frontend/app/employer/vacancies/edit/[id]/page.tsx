'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/axios';
import { useRouter, useParams } from 'next/navigation';

export default function EditVacancy() {
  const router = useRouter();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    company_name: '',
    position: '',
    description: '',
    employment_type: 'Full Time',
    location: '',
    work_type: 'WFO',
    is_remote: false,
    min_salary: '',
    max_salary: '',
    show_salary: true,
    min_experience: 'Lulusan Baru',
    candidates_needed: 1,
    active_until: '',
  });

  useEffect(() => {
    const fetchVacancy = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await api.get(`/vacancies/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        // Menangani struktur response Laravel yang berbeda (data.data atau data)
        const data = res.data.data || res.data;
        
        setFormData({
          ...data,
          // Pastikan format tanggal hanya YYYY-MM-DD agar bisa dibaca input type="date"
          active_until: data.active_until ? data.active_until.split('T')[0] : '',
          // Pastikan is_remote terbaca sebagai boolean
          is_remote: Boolean(data.is_remote),
          show_salary: Boolean(data.show_salary)
        });
      } catch (err) {
        console.error("Fetch Error:", err);
        alert('Gagal mengambil data lowongan');
        router.push('/employer/dashboard');
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchVacancy();
  }, [id, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const token = localStorage.getItem('token');
      
      // PERBAIKAN: Format ulang nilai agar sesuai ENUM database
      const payload = {
        ...formData,
        // Mengubah "Full Time" menjadi "full-time", dst.
        employment_type: formData.employment_type.toLowerCase().replace(' ', '-'),
        // Mengubah "WFO" menjadi "wfo", dst.
        work_type: formData.work_type.toLowerCase(),
        
        min_salary: formData.min_salary ? Number(formData.min_salary) : null,
        max_salary: formData.max_salary ? Number(formData.max_salary) : null,
        candidates_needed: Number(formData.candidates_needed),
        is_remote: formData.is_remote ? 1 : 0,
        show_salary: formData.show_salary ? 1 : 0,
      };

      await api.put(`/vacancies/${id}`, payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      alert('Lowongan berhasil diperbarui!');
      router.push('/employer/dashboard');
    } catch (err: any) {
      console.error("Update Error Detail:", err.response?.data);
      alert('Gagal memperbarui: ' + (err.response?.data?.message || 'Cek kembali inputan anda'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-20 text-center font-bold">Menyinkronkan data...</div>;

  return (
    <main className="min-h-screen bg-[#F8F9FA] text-[#2D3E50] font-sans">
      <div className="bg-[#1A2531] pt-16 pb-32 px-6 text-center md:text-left">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-2">Edit Lowongan Pekerjaan</h1>
          <p className="text-gray-400 text-sm">Perbarui informasi lowongan Anda agar tetap relevan.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-20 pb-20">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8 md:p-12 space-y-8 border border-gray-100">
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold block">Judul lowongan <span className="text-red-500">*</span></label>
              <input type="text" className="w-full p-3 border rounded-lg bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all" 
                value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold block">Nama Perusahaan <span className="text-red-500">*</span></label>
              <input type="text" className="w-full p-3 border rounded-lg bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                value={formData.company_name} onChange={(e) => setFormData({...formData, company_name: e.target.value})} required />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold block">Posisi Spesifik <span className="text-red-500">*</span></label>
            <input type="text" className="w-full p-3 border rounded-lg bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={formData.position} onChange={(e) => setFormData({...formData, position: e.target.value})} required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold block">Deskripsi <span className="text-red-500">*</span></label>
            <textarea rows={6} className="w-full p-4 border rounded-lg bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="text-sm font-bold block">Tipe pekerjaan <span className="text-red-500">*</span></label>
              <div className="grid grid-cols-2 gap-3">
                {['Full Time', 'Part Time', 'Contract', 'Internship'].map((type) => (
                  <label key={type} className="flex items-center gap-2 text-sm cursor-pointer p-2 border rounded-md hover:bg-gray-50">
                    <input type="radio" name="employment_type" value={type} checked={formData.employment_type === type}
                      onChange={(e) => setFormData({...formData, employment_type: e.target.value})} /> {type}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold block">Lokasi & Metode</label>
              <div className="flex gap-3">
                <input type="text" placeholder="Kota" className="flex-1 p-3 border rounded-lg bg-gray-50 text-sm"
                  value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} />
                <select className="p-3 border rounded-lg bg-gray-50 text-sm" value={formData.work_type}
                  onChange={(e) => setFormData({...formData, work_type: e.target.value})}>
                  <option value="WFO">WFO</option>
                  <option value="WFH">WFH</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
              <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
                <input type="checkbox" checked={formData.is_remote} onChange={(e) => setFormData({...formData, is_remote: e.target.checked})} />
                Lowongan ini bisa dikerjakan secara Remote
              </label>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold block">Rentang gaji per bulan <span className="text-red-500">*</span></label>
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <span className="absolute left-3 top-3 text-gray-400 text-sm font-semibold">Rp</span>
                <input type="number" placeholder="Min" className="w-full pl-10 p-3 border rounded-lg bg-gray-50 text-sm"
                  value={formData.min_salary} onChange={(e) => setFormData({...formData, min_salary: e.target.value})} />
              </div>
              <span className="text-gray-400">-</span>
              <div className="relative flex-1">
                <span className="absolute left-3 top-3 text-gray-400 text-sm font-semibold">Rp</span>
                <input type="number" placeholder="Max" className="w-full pl-10 p-3 border rounded-lg bg-gray-50 text-sm"
                  value={formData.max_salary} onChange={(e) => setFormData({...formData, max_salary: e.target.value})} />
              </div>
              <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                <input type="checkbox" checked={formData.show_salary} onChange={(e) => setFormData({...formData, show_salary: e.target.checked})} /> Tampilkan
              </label>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 pt-4 border-t">
            <div className="space-y-2">
              <label className="text-sm font-bold block">Minimal Pengalaman</label>
              <select className="w-full p-3 border rounded-lg bg-gray-50 text-sm" value={formData.min_experience}
                onChange={(e) => setFormData({...formData, min_experience: e.target.value})}>
                <option>Lulusan Baru</option>
                <option>1 - 3 Tahun</option>
                <option>3 - 5 Tahun</option>
                <option>Di atas 5 Tahun</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold block">Jumlah Kandidat</label>
              <input type="number" className="w-full p-3 border rounded-lg bg-gray-50 text-sm"
                value={formData.candidates_needed} onChange={(e) => setFormData({...formData, candidates_needed: parseInt(e.target.value) || 0})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold block">Aktif Hingga <span className="text-red-500">*</span></label>
              <input type="date" className="w-full p-3 border rounded-lg bg-gray-50 text-sm"
                value={formData.active_until} onChange={(e) => setFormData({...formData, active_until: e.target.value})} required />
            </div>
          </div>

          <div className="flex gap-4 pt-10">
            <button type="submit" disabled={submitting}
              className="bg-[#2D3E50] text-white px-10 py-3 rounded-lg font-bold text-sm hover:bg-[#1A2531] transition-all shadow-lg disabled:opacity-50">
              {submitting ? 'Sedang Menyimpan...' : 'Simpan Perubahan'}
            </button>
            <button type="button" onClick={() => router.back()}
              className="border border-gray-300 px-10 py-3 rounded-lg font-bold text-sm hover:bg-gray-50 transition-colors">
              Batal
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}