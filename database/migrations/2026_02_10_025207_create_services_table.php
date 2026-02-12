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
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('name', 100);
            $table->string('code', 20)->unique();
            $table->text('description');
            $table->foreignId('department_id')->constrained()->onDelete('cascade');
            $table->enum('status', ['active', 'inactive', 'under_review'])->default('active');
            $table->decimal('processing_fee', 10, 2)->default(0.00);
            $table->integer('processing_days')->default(1);
            $table->json('requirements')->nullable();
            $table->text('procedures')->nullable();
            $table->boolean('is_online_applicable')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
