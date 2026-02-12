<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthControllers extends Controller
{
    /**
     * Display a listing of the resource.
     */

//=============Register============
public function registerForm()
{
    return view('register.index');
}

//
public function register(Request $request)
{
    $request->validate([
        'name' => 'required|string|max:255',
        'email' => 'required|string|email|unique:users',
        'password' => 'required|string|min:8|confirmed',
        'role' => 'required|in:seeker,employer', // Validasi role harus seeker atau employer
    ]);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
        'role' => $request->role, // Simpan role ke database
    ]);

    if ($request->expectsJson() || $request->is('api/*')) {
        return response()->json([
            'success' => true,
            'message' => 'Registrasi Berhasil',
            'user' => $user
        ], 201);
    }

    return redirect('/auth')->with('success', 'Registration successful!');
}
    
//=============LOGIN============
    public function index()
    {
        if (Auth::check()) {
            return redirect('/dashboard');
        }
        return view('login.index');
    }

   public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    if (Auth::attempt($credentials)) {
        $user = Auth::user();

        // CEK: Apakah ini permintaan dari API (Next.js)?
        if ($request->expectsJson() || $request->is('api/*')) {
            // Hapus token lama jika ada
            $user->tokens()->delete();
            
            // Buat token baru
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'success' => true,
                'message' => 'Login Berhasil',
                'access_token' => $token,
                'token_type' => 'Bearer',
                'user' => $user
            ]);
        }

        // Kalau dari Web biasa (Blade)
        $request->session()->regenerate();
        return redirect()->intended('dashboard');
    }

    // --- BAGIAN INI HARUS DI DALAM FUNGSI LOGIN ---
    
    // Jika gagal dan ini adalah API
    if ($request->expectsJson() || $request->is('api/*')) {
        return response()->json([
            'success' => false,
            'message' => 'Email atau Password salah.'
        ], 401);
    }

    // Jika gagal dan ini adalah Web
    return back()->withErrors([
        'email' => 'The provided credentials do not match our records.',
    ])->onlyInput('email');
} // <--- KURUNG PENUTUP FUNGSI LOGIN CUMA ADA SATU DI SINI

//=================================Logout=================================
    public function logout(Request $request)
    {
    // Jika dari API, hapus token
    if ($request->is('api/*') || $request->expectsJson()) {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Logged out successfully']);
    }

    // Jika dari Web (Blade)
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect('/auth');
    }
}
