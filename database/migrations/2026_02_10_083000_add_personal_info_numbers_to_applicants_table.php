<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('applicants', function (Blueprint $table) {
            if (!Schema::hasColumn('applicants', 'height_m')) {
                $table->decimal('height_m', 5, 2)->nullable()->after('nationality');
            }
            if (!Schema::hasColumn('applicants', 'weight_kg')) {
                $table->decimal('weight_kg', 6, 2)->nullable()->after('height_m');
            }
            if (!Schema::hasColumn('applicants', 'blood_type')) {
                $table->string('blood_type', 10)->nullable()->after('weight_kg');
            }

            if (!Schema::hasColumn('applicants', 'umid_id_no')) {
                $table->string('umid_id_no', 30)->nullable()->after('blood_type');
            }
            if (!Schema::hasColumn('applicants', 'pagibig_no')) {
                $table->string('pagibig_no', 30)->nullable()->after('umid_id_no');
            }
            if (!Schema::hasColumn('applicants', 'philsys_psn')) {
                $table->string('philsys_psn', 30)->nullable()->after('pagibig_no');
            }
            if (!Schema::hasColumn('applicants', 'tin_no')) {
                $table->string('tin_no', 30)->nullable()->after('philsys_psn');
            }
            if (!Schema::hasColumn('applicants', 'agency_employee_no')) {
                $table->string('agency_employee_no', 30)->nullable()->after('tin_no');
            }
        });
    }

    public function down(): void
    {
        Schema::table('applicants', function (Blueprint $table) {
            $columns = [
                'height_m',
                'weight_kg',
                'blood_type',
                'umid_id_no',
                'pagibig_no',
                'philsys_psn',
                'tin_no',
                'agency_employee_no',
            ];

            foreach ($columns as $column) {
                if (Schema::hasColumn('applicants', $column)) {
                    $table->dropColumn($column);
                }
            }
        });
    }
};
