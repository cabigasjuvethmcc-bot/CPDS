<?php

use Illuminate\Support\Facades\Route;
use App\Models\User;
use App\Models\Department;
use App\Models\Employee;
use App\Models\Applicant;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\UserManagementController;
use App\Http\Controllers\Admin\ApplicantManagementController;
use App\Http\Controllers\Admin\SystemSettingsController;
use App\Http\Controllers\Auth\LoginController;
use App\Http\Controllers\User\UserLoginController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/test-db', function () {
    try {
        $driver = \DB::connection()->getDriverName();
        $databaseName = \DB::connection()->getDatabaseName();
        $userCount = User::count();
        $departmentCount = Department::count();
        $employeeCount = Employee::count();
        $applicantCount = Applicant::count();
        
        return response()->json([
            'status' => 'success',
            'database' => $driver,
            'database_name' => $databaseName,
            'tables' => [
                'users' => $userCount,
                'departments' => $departmentCount,
                'employees' => $employeeCount,
                'applicants' => $applicantCount,
            ]
        ]);
    } catch (\Exception $e) {
        return response()->json([
            'status' => 'error',
            'message' => $e->getMessage()
        ]);
    }
});

Route::view('/pds', 'pds');

// Test route for debugging
Route::get('/test-login', function() {
    return 'Login test route working - ' . date('Y-m-d H:i:s');
});


// Unified Login Routes
Route::get('/login', [LoginController::class, 'showLoginForm'])->name('login');
Route::post('/login', [LoginController::class, 'login'])->name('login.submit');
Route::post('/logout', [LoginController::class, 'logout'])->name('logout');

// User Dashboard Routes (protected by auth middleware)
Route::prefix('user')->name('user.')->middleware('auth')->group(function () {
    Route::get('/dashboard', [UserLoginController::class, 'dashboard'])->name('dashboard');
    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');
});

// Admin Routes (protected by admin middleware)
Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'dashboard'])->name('dashboard');
    Route::post('/logout', [LoginController::class, 'logout'])->name('logout');
    
    // User Management Routes
    Route::get('/users', [UserManagementController::class, 'index'])->name('users.index');
    Route::get('/users/create', [UserManagementController::class, 'create'])->name('users.create');
    Route::post('/users', [UserManagementController::class, 'store'])->name('users.store');
    Route::get('/users/roles', [UserManagementController::class, 'manageRoles'])->name('users.roles');
    
    // Applicant Management Routes
    Route::get('/applicants', [ApplicantManagementController::class, 'index'])->name('applicants.index');
    Route::get('/applicants/pending', [ApplicantManagementController::class, 'pending'])->name('applicants.pending');
    Route::get('/applicants/approved', [ApplicantManagementController::class, 'approved'])->name('applicants.approved');
    Route::post('/applicants/{id}/approve', [ApplicantManagementController::class, 'approve'])->name('applicants.approve');
    Route::post('/applicants/{id}/reject', [ApplicantManagementController::class, 'reject'])->name('applicants.reject');
    
    // System Settings Routes
    Route::get('/settings/configuration', [SystemSettingsController::class, 'configuration'])->name('settings.configuration');
    Route::get('/settings/backup', [SystemSettingsController::class, 'backup'])->name('settings.backup');
    Route::post('/settings/backup/create', [SystemSettingsController::class, 'createBackup'])->name('settings.backup.create');
    Route::post('/settings/restore', [SystemSettingsController::class, 'restore'])->name('settings.restore');
});

require __DIR__.'/auth.php';
