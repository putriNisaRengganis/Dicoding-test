<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('vacancies', function (Blueprint $table) {
            //
            $table->string('position')->after('title'); 
            $table->integer('candidates_needed')->after('employment_type'); 
            $table->date('active_until')->nullable()->after('candidates_needed'); 
            $table->boolean('is_remote')->default(false)->after('location'); 
            $table->bigInteger('min_salary')->nullable()->after('description'); 
            $table->bigInteger('max_salary')->nullable()->after('min_salary'); 
            $table->boolean('show_salary')->default(true)->after('max_salary'); 
            $table->string('min_experience')->after('show_salary'); 
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('vacancies', function (Blueprint $table) {
            $table->dropColumn([
                'position',
                'candidates_needed',
                'active_until',
                'is_remote',
                'min_salary',
                'max_salary',
                'show_salary',
                'min_experience'
            ]);
        });
    }
};
