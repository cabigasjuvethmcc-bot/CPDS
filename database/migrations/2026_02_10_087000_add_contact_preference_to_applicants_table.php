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
        if (!Schema::hasColumn('applicants', 'contact_preference')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->string('contact_preference', 30)->nullable(); // Email/Call/Text
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('applicants', 'contact_preference')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->dropColumn('contact_preference');
            });
        }
    }
};
