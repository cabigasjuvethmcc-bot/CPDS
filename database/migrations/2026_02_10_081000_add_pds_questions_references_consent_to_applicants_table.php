<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('applicants', function (Blueprint $table) {
            if (!Schema::hasColumn('applicants', 'place_of_birth')) {
                $table->string('place_of_birth', 200)->nullable()->after('birth_date');
            }

            if (!Schema::hasColumn('applicants', 'has_disability')) {
                $table->boolean('has_disability')->default(false)->after('postal_code');
            }
            if (!Schema::hasColumn('applicants', 'disability_details')) {
                $table->string('disability_details', 255)->nullable()->after('has_disability');
            }
            if (!Schema::hasColumn('applicants', 'is_solo_parent')) {
                $table->boolean('is_solo_parent')->default(false)->after('disability_details');
            }

            if (!Schema::hasColumn('applicants', 'emergency_contact_name')) {
                $table->string('emergency_contact_name', 150)->nullable()->after('is_solo_parent');
            }
            if (!Schema::hasColumn('applicants', 'emergency_contact_relationship')) {
                $table->string('emergency_contact_relationship', 100)->nullable()->after('emergency_contact_name');
            }
            if (!Schema::hasColumn('applicants', 'emergency_contact_mobile')) {
                $table->string('emergency_contact_mobile', 30)->nullable()->after('emergency_contact_relationship');
            }

            if (!Schema::hasColumn('applicants', 'questions_34_40')) {
                $table->json('questions_34_40')->nullable()->after('emergency_contact_mobile');
            }

            if (!Schema::hasColumn('applicants', 'references')) {
                $table->json('references')->nullable()->after('questions_34_40');
            }

            if (!Schema::hasColumn('applicants', 'consent_agreed')) {
                $table->boolean('consent_agreed')->default(false)->after('references');
            }
            if (!Schema::hasColumn('applicants', 'government_id_no')) {
                $table->string('government_id_no', 60)->nullable()->after('consent_agreed');
            }
            if (!Schema::hasColumn('applicants', 'government_id_issued_date')) {
                $table->date('government_id_issued_date')->nullable()->after('government_id_no');
            }
            if (!Schema::hasColumn('applicants', 'photo_path')) {
                $table->string('photo_path', 255)->nullable()->after('government_id_issued_date');
            }
        });
    }

    public function down(): void
    {
        Schema::table('applicants', function (Blueprint $table) {
            $columns = [
                'place_of_birth',
                'has_disability',
                'disability_details',
                'is_solo_parent',
                'emergency_contact_name',
                'emergency_contact_relationship',
                'emergency_contact_mobile',
                'questions_34_40',
                'references',
                'consent_agreed',
                'government_id_no',
                'government_id_issued_date',
                'photo_path',
            ];

            foreach ($columns as $column) {
                if (Schema::hasColumn('applicants', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
