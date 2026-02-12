🚀 Setup Instructions

DB_DATABASE=dicoding_test

1. Akun jika ingin mencoba 
'email' => 'test@example.com',
'password' => password123,
role sebagai seeker
       
'email' => 'employer@example.com',
'password' => password123,
role sebagai employer

2. Prasyarat
PHP >= 8.2 & Composer

Node.js & npm

MySQL

3. Backend (Laravel)
Masuk ke folder backend: cd backend

Instal dependensi: composer install

Salin environment: cp .env.example .env (Sesuaikan DB_DATABASE=dicoding_test)

Generate key & Migrate:

Bash
php artisan key:generate
php artisan migrate:fresh --seed
Jalankan server: php artisan serve

4. Frontend (Next.js)
Masuk ke folder frontend: cd frontend

Instal dependensi: npm install

Instal Playwright: npx playwright install chromium

Jalankan aplikasi: npm run dev

 Run All Tests
1. Unit & Integration Test (Backend)
Menguji logika CRUD API dan fitur pencarian di sisi server.

Bash
cd backend
php artisan test
2. End-to-End (E2E) Test (Frontend)
Menggunakan Playwright untuk mensimulasikan alur pengguna: membuka daftar, mencari lowongan, dan melihat detail.
Pastikan server backend dan frontend sudah aktif sebelum menjalankan perintah ini.

Bash
cd frontend
npx playwright test