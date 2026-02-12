<?php

use Illuminate\Http\Request;
use App\Http\Controllers\AuthControllers;
use App\Http\Controllers\VacancyController;
use App\Http\Controllers\Api\ApplicationController;
use Illuminate\Support\Facades\Route;

// Info User Login
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

// Auth
Route::post('/register', [AuthControllers::class, 'register']);
Route::post('/login', [AuthControllers::class, 'login']);
Route::post('/logout', [AuthControllers::class, 'logout'])->middleware('auth:sanctum');

// Public Vacancies
Route::get('/vacancies', [VacancyController::class, 'index']); 
Route::get('/vacancies/{id}', [VacancyController::class, 'show']);

// Protected Routes
Route::middleware('auth:sanctum')->group(function () {
    
    // Khusus Employer (Penyedia Lowongan)
    Route::get('/my-vacancies', [VacancyController::class, 'myVacancies']); // <--- TAMBAHKAN INI
    Route::post('/vacancies', [VacancyController::class, 'store']);
    Route::put('/vacancies/{id}', [VacancyController::class, 'update']);
    Route::delete('/vacancies/{id}', [VacancyController::class, 'destroy']);

    // Applications (Pencari Kerja & Employer)
    Route::get('/applications', [ApplicationController::class, 'index']); 
    Route::post('/applications', [ApplicationController::class, 'store']);
});