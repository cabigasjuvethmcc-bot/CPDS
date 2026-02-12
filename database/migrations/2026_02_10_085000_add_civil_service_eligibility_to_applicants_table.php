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
        if (!Schema::hasColumn('applicants', 'civil_service_eligibility')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->json('civil_service_eligibility')->nullable(); // array of eligibility objects
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('applicants', 'civil_service_eligibility')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->dropColumn('civil_service_eligibility');
            });
        }
    }
};
