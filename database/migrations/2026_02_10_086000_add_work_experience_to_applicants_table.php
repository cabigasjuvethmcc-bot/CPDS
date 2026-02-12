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
        if (!Schema::hasColumn('applicants', 'work_experience')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->json('work_experience')->nullable(); // array of work experience objects
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('applicants', 'work_experience')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->dropColumn('work_experience');
            });
        }
    }
};
