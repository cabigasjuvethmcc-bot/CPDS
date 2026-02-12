<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Applicant;

class ApplicantManagementController extends Controller
{
    public function index()
    {
        try {
            $applicants = Applicant::all();
            return view('admin.applicants.index', compact('applicants'));
        } catch (\Exception $e) {
            return view('admin.applicants.index', ['applicants' => collect([]), 'error' => 'Database connection failed']);
        }
    }

    public function pending()
    {
        try {
            $applicants = Applicant::where('status', 'pending')->get();
            return view('admin.applicants.pending', compact('applicants'));
        } catch (\Exception $e) {
            return view('admin.applicants.pending', ['applicants' => collect([]), 'error' => 'Database connection failed']);
        }
    }

    public function approved()
    {
        try {
            $applicants = Applicant::where('status', 'approved')->get();
            return view('admin.applicants.approved', compact('applicants'));
        } catch (\Exception $e) {
            return view('admin.applicants.approved', ['applicants' => collect([]), 'error' => 'Database connection failed']);
        }
    }

    public function approve($id)
    {
        try {
            $applicant = Applicant::findOrFail($id);
            $applicant->update(['status' => 'approved']);
            
            return redirect()->back()->with('success', 'Application approved successfully');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to approve application: ' . $e->getMessage());
        }
    }

    public function reject($id)
    {
        try {
            $applicant = Applicant::findOrFail($id);
            $applicant->update(['status' => 'rejected']);
            
            return redirect()->back()->with('success', 'Application rejected successfully');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to reject application: ' . $e->getMessage());
        }
    }
}
