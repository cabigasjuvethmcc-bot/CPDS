<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('applicants', function (Blueprint $table) {
            $table->id();
            $table->uuid('applicant_guid')->unique();

            $table->string('last_name', 100);
            $table->string('first_name', 100);
            $table->string('middle_name', 100)->nullable();
            $table->string('suffix', 20)->nullable();

            $table->date('birth_date')->nullable();
            $table->string('sex', 20)->nullable();
            $table->string('civil_status', 30)->nullable();
            $table->string('nationality', 60)->nullable();

            $table->string('email', 254)->nullable()->unique();
            $table->string('mobile_no', 30)->nullable();
            $table->string('telephone_no', 30)->nullable();

            $table->string('address_line1', 200)->nullable();
            $table->string('address_line2', 200)->nullable();
            $table->string('city', 100)->nullable();
            $table->string('province', 100)->nullable();
            $table->string('postal_code', 20)->nullable();

            $table->timestamps();

            $table->index(['last_name', 'first_name', 'middle_name']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('applicants');
    }
};
