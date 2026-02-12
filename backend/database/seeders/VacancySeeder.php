<?php

namespace Database\Seeders;

use App\Models\Vacancy;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class VacancySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $vacancies = [
            [
                'user_id' => 1,
                'title' => 'Senior Frontend Developer',
                'position' => 'Senior Developer',
                'company_name' => 'Tech Innovate ID',
                'description' => 'Kami mencari pengembang Frontend yang ahli dalam React dan Tailwind CSS.',
                'location' => 'Jakarta Selatan',
                'work_type' => 'hybrid',
                'employment_type' => 'full-time',
                'status' => 'open',
                'candidates_needed' => 2,
                'active_until' => '2026-12-31',
                'is_remote' => true,
                'min_salary' => 12000000,
                'max_salary' => 18000000,
                'show_salary' => true,
                'min_experience' => '3 Tahun',
            ],
            [
                'user_id' => 1,
                'title' => 'Junior Laravel Developer',
                'position' => 'Backend Developer',
                'company_name' => 'Startup Maju Jaya',
                'description' => 'Membangun dan memelihara API menggunakan Laravel 11.',
                'location' => 'Bandung',
                'work_type' => 'wfo',
                'employment_type' => 'full-time',
                'status' => 'open',
                'candidates_needed' => 1,
                'active_until' => '2026-06-30',
                'is_remote' => false,
                'min_salary' => 6000000,
                'max_salary' => 9000000,
                'show_salary' => true,
                'min_experience' => 'Fresh Graduate',
            ],
            [
                'user_id' => 1,
                'title' => 'UI/UX Designer Intern',
                'position' => 'Designer',
                'company_name' => 'Creative Studio',
                'description' => 'Membantu tim dalam mendesain antarmuka aplikasi mobile.',
                'location' => 'Remote',
                'work_type' => 'wfh',
                'employment_type' => 'internship',
                'status' => 'open',
                'candidates_needed' => 3,
                'active_until' => '2026-05-15',
                'is_remote' => true,
                'min_salary' => 2000000,
                'max_salary' => 3000000,
                'show_salary' => false,
                'min_experience' => 'None',
            ],
        ];

        foreach ($vacancies as $vacancy) {
            Vacancy::create($vacancy);
        }
    }
}
