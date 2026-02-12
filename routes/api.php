<?php

use App\Http\Controllers\Api\ApplicantController;
use App\Http\Controllers\Api\DepartmentController;
use App\Http\Controllers\Api\EmployeeController;
use App\Http\Controllers\Api\ServiceController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

require __DIR__.'/auth.php';

Route::middleware(['auth:sanctum'])->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('applicants', [ApplicantController::class, 'store']);

Route::get('applicants/{applicant}', [ApplicantController::class, 'show'])
    ->where('applicant', 'CPDS-\d{4}-\d{6}');

Route::middleware(['auth:sanctum'])->group(function () {
    Route::apiResource('applicants', ApplicantController::class)
        ->parameters(['applicants' => 'applicant'])
        ->only(['index', 'update']);
    Route::apiResource('departments', DepartmentController::class);
    Route::apiResource('employees', EmployeeController::class);
    Route::apiResource('services', ServiceController::class);
});
