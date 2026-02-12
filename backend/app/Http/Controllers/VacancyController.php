<?php

namespace App\Http\Controllers;

use App\Models\Vacancy;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class VacancyController extends Controller
{
    public function index(Request $request) 
    {
        try {
            $query = Vacancy::query(); // Gunakan query builder

            // Filter status open (jika kolom status ada di DB)
            $query->where('status', 'open');

            // Logika Pencarian
            if ($request->has('search')) {
                $search = $request->query('search');
                $query->where('title', 'like', "%{$search}%");
            }

            $vacancies = $query->latest()->paginate(10); 

            return response()->json($vacancies);
        } catch (\Exception $e) {
            // Jika error, Laravel akan mengirim status 500
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }


    public function show($id)
    {
        try {
            $vacancy = Vacancy::findOrFail($id);
            return response()->json($vacancy);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Lowongan tidak ditemukan'], 404);
        }
    }

    public function myVacancies()
    {
        try {
            $vacancies = Vacancy::where('user_id', auth()->id())
                ->withCount('applications') 
                ->latest()
                ->get();

            return response()->json($vacancies);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'             => 'required|string|max:255',
            'position'          => 'required|string',
            'company_name'      => 'required|string',
            'description'       => 'required|string',
            'location'          => 'required|string',
            'work_type'         => 'required|string', // Dibuat string agar fleksibel dengan huruf besar/kecil
            'employment_type'   => 'required|string', // Dibuat string agar fleksibel
            'candidates_needed' => 'required|integer|min:1',
            'active_until'      => 'required|date',
            'is_remote'         => 'required|boolean',
            'min_salary'        => 'nullable|numeric',
            'max_salary'        => 'nullable|numeric',
            'show_salary'       => 'required|boolean',
            'min_experience'    => 'required|string',
        ]);

        $vacancy = Vacancy::create(array_merge($validated, [
            'user_id' => Auth::id(),
            'status'  => 'open'
        ]));

        return response()->json(['success' => true, 'data' => $vacancy], 201);
    }

    /**
     * FUNGSI UPDATE YANG BARU DITAMBAHKAN
     */
    public function update(Request $request, $id)
    {
        try {
            // Pastikan hanya pemilik lowongan yang bisa mengedit
            $vacancy = Vacancy::where('id', $id)
                ->where('user_id', Auth::id())
                ->firstOrFail();

            $validated = $request->validate([
                'title'             => 'required|string|max:255',
                'position'          => 'required|string',
                'company_name'      => 'required|string',
                'description'       => 'required|string',
                'location'          => 'required|string',
                'work_type'         => 'required|string',
                'employment_type'   => 'required|string',
                'candidates_needed' => 'required|integer|min:1',
                'active_until'      => 'required|date',
                'is_remote'         => 'required|boolean',
                'min_salary'        => 'nullable|numeric',
                'max_salary'        => 'nullable|numeric',
                'show_salary'       => 'required|boolean',
                'min_experience'    => 'required|string',
            ]);

            $vacancy->update($validated);

            return response()->json([
                'success' => true, 
                'message' => 'Lowongan berhasil diperbarui', 
                'data' => $vacancy
            ]);
        } catch (\Illuminate\Database\Eloquent\ModelNotFoundException $e) {
            return response()->json(['error' => 'Lowongan tidak ditemukan atau Anda tidak memiliki akses'], 404);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function destroy($id)
    {
        try {
            $vacancy = Vacancy::where('id', $id)->where('user_id', Auth::id())->firstOrFail();
            $vacancy->delete();
            return response()->json(['success' => true, 'message' => 'Berhasil dihapus']);
        } catch (\Exception $e) {
            return response()->json(['error' => 'Gagal menghapus data'], 500);
        }
    }
}