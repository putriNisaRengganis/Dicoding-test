<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ApplicationController extends Controller
{
    public function index()
{
    $apps = Application::with('vacancy')
                ->where('user_id', auth()->id())
                ->latest()
                ->get();

    return response()->json([
        'status' => 'success',
        'data' => $apps
    ]);
}
    public function store(Request $request)
    {
        $request->validate([
            'vacancy_id' => 'required|exists:vacancies,id',
        ]);

        // Cek apakah user sudah pernah melamar di lowongan ini
        $exists = Application::where('user_id', Auth::id())
                    ->where('vacancy_id', $request->vacancy_id)
                    ->exists();

        if ($exists) {
            return response()->json(['message' => 'Kamu sudah melamar di lowongan ini.'], 422);
        }

        $application = Application::create([
            'user_id' => Auth::id(),
            'vacancy_id' => $request->vacancy_id,
            'status' => 'pending'
        ]);

        return response()->json([
            'message' => 'Lamaran berhasil terkirim!',
            'data' => $application
        ], 201);
    }
}
    

