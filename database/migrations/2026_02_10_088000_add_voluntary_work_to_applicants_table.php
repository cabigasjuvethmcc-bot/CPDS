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
        if (!Schema::hasColumn('applicants', 'voluntary_work')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->json('voluntary_work')->nullable(); // array of voluntary work objects
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasColumn('applicants', 'voluntary_work')) {
            Schema::table('applicants', function (Blueprint $table) {
                $table->dropColumn('voluntary_work');
            });
        }
    }
};
