<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class AdminDashboardController extends Controller
{
    /**
     * Display the admin dashboard.
     */
    public function dashboard()
    {
        // Get admin email from session or auth
        $adminEmail = session('admin_email', auth()->user()->email ?? 'Admin');
        
        // Try to get statistics from database, fallback to zeros if database fails
        try {
            $stats = [
                'users' => \App\Models\User::count(),
                'applicants' => \App\Models\Applicant::count(),
                'employees' => \App\Models\Employee::count(),
                'departments' => \App\Models\Department::count(),
            ];
        } catch (\Exception $e) {
            $stats = [
                'users' => 0,
                'applicants' => 0,
                'employees' => 0,
                'departments' => 0,
            ];
        }

        return view('admin.dashboard', compact('stats', 'adminEmail'));
    }
}
