<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Vacancy extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'position',
        'company_name',
        'description',
        'location',
        'work_type',
        'employment_type',
        'status',
        'candidates_needed',
        'active_until',
        'is_remote',
        'min_salary',
        'max_salary',
        'show_salary',
        'min_experience'
    ];

    // TAMBAHKAN INI: Relasi ke tabel Applications
    public function applications()
    {
        return $this->hasMany(Application::class);
    }

    // OPSIONAL: Relasi ke User (Pemilik Lowongan/Employer)
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}