<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create or update admin user
        User::updateOrCreate(
            ['email' => 'cpds@example.com'],
            [
                'name' => 'CPDS Administrator',
                'email' => 'cpds@example.com',
                'password' => Hash::make('123j123j123j'),
                'email_verified_at' => now(),
            ]
        );

        $this->command->info('Admin user created successfully!');
        $this->command->info('Email: cpds@example.com');
        $this->command->info('Password: 123j123j123j');
    }
}
