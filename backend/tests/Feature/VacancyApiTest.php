<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Vacancy;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class VacancyApiTest extends TestCase
{
    use RefreshDatabase;

    protected $user;

    protected function setUp(): void
    {
        parent::setUp();
        // Buat user untuk simulasi login (karena store/update butuh auth)
        $this->user = User::factory()->create();
    }

    #[Test]
    public function it_can_fetch_all_vacancies()
    {
        Vacancy::factory()->create(['title' => 'Programmer', 'status' => 'open']);
        $response = $this->getJson('/api/vacancies');
        $response->assertStatus(200);
    }

    #[Test] 
    public function it_can_search_vacancies_by_title()
    {
        Vacancy::factory()->create(['title' => 'Laravel Developer', 'status' => 'open']);
        Vacancy::factory()->create(['title' => 'React Developer', 'status' => 'open']);
        
        $response = $this->getJson('/api/vacancies?search=Laravel');

        $response->assertStatus(200)
                 ->assertJsonFragment(['title' => 'Laravel Developer'])
                 ->assertJsonMissing(['title' => 'React Developer']);
    }

    #[Test]
    public function it_can_create_a_vacancy()
    {
        $data = [
            'title' => 'Backend Engineer',
            'position' => 'Senior',
            'company_name' => 'Dicoding Indonesia',
            'description' => 'Membangun platform edukasi.',
            'location' => 'Bandung',
            'work_type' => 'hybrid',
            'employment_type' => 'full-time',
            'candidates_needed' => 2,
            'active_until' => now()->addDays(7)->toDateString(),
            'is_remote' => true,
            'show_salary' => true,
            'min_experience' => '2 Tahun',
        ];

        // Jalankan sebagai user yang login
        $response = $this->actingAs($this->user)->postJson('/api/vacancies', $data);

        $response->assertStatus(201);
        $this->assertDatabaseHas('vacancies', ['title' => 'Backend Engineer']);
    }

    #[Test]
    public function it_can_update_its_own_vacancy()
    {
        $vacancy = Vacancy::factory()->create(['user_id' => $this->user->id]);

        $response = $this->actingAs($this->user)->putJson("/api/vacancies/{$vacancy->id}", [
            'title' => 'Updated Title',
            'position' => 'Manager',
            'company_name' => 'Dicoding',
            'description' => 'New Description',
            'location' => 'Jakarta',
            'work_type' => 'wfo',
            'employment_type' => 'contract',
            'candidates_needed' => 1,
            'active_until' => now()->addDays(10)->toDateString(),
            'is_remote' => false,
            'show_salary' => true,
            'min_experience' => '5 Tahun',
        ]);

        $response->assertStatus(200);
        $this->assertDatabaseHas('vacancies', ['title' => 'Updated Title']);
    }
}