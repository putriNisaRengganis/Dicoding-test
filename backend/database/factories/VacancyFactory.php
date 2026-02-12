<?php

namespace Database\Factories;

use App\Models\Vacancy;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\vacancy>
 */
class VacancyFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    protected $model = Vacancy::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(), // Ini otomatis bikin user baru buat ngetes
            'title' => $this->faker->jobTitle(),
            'position' => $this->faker->jobTitle(), // Tambahkan ini
            'company_name' => $this->faker->company(),
            'description' => $this->faker->paragraph(),
            'location' => $this->faker->city(),
            'work_type' => $this->faker->randomElement(['wfo', 'wfh', 'hybrid']),
            'employment_type' => $this->faker->randomElement(['full-time', 'part-time', 'contract', 'internship']),
            'candidates_needed' => $this->faker->numberBetween(1, 10),
            'active_until' => now()->addMonths(3),
            'is_remote' => $this->faker->boolean(),
            'min_salary' => 5000000,
            'max_salary' => 10000000,
            'show_salary' => true,
            'min_experience' => '1 Tahun',
            'status' => 'open',
        ];
    }
}
