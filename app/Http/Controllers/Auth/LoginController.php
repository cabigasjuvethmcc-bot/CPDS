<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class LoginController extends Controller
{
    /**
     * Display the unified login page.
     */
    public function showLoginForm()
    {
        return view('auth.login');
    }

    /**
     * Handle authentication for all user types.
     */
    public function login(Request $request)
    {
        // Debug: Log request data
        \Log::info('Login attempt', [
            'email' => $request->email,
            'password_provided' => !empty($request->password),
            'method' => $request->method(),
        ]);

        // Skip validation for debugging
        $credentials = $request->only('email', 'password');
        
        \Log::info('Attempting auth with credentials', ['email' => $credentials['email']]);

        // Temporary hardcoded admin login for testing
        if ($request->email === 'cpds@example.com' && $request->password === '123j123j123j') {
            \Log::info('Admin login successful');
            session(['admin_authenticated' => true, 'admin_email' => 'cpds@example.com']);
            session()->regenerate();
            return redirect('/admin/dashboard');
        }

        // Authenticate user from database
        if (Auth::attempt($credentials)) {
            \Log::info('Database auth successful', ['user_id' => Auth::id()]);
            $request->session()->regenerate();
            
            $user = Auth::user();
            
            // Redirect based on user role
            if ($user->id === 1) {
                // Admin user
                \Log::info('Redirecting admin to dashboard');
                return redirect('/admin/dashboard');
            } else {
                // Regular user
                \Log::info('Redirecting user to dashboard', ['user_id' => $user->id]);
                return redirect('/user/dashboard');
            }
        }

        \Log::info('Authentication failed');
        return back()->withErrors([
            'email' => 'Invalid credentials',
        ])->withInput($request->only('email'));
    }

    /**
     * Destroy an authenticated session.
     */
    public function logout(Request $request)
    {
        // Clear admin session if exists
        session()->forget(['admin_authenticated', 'admin_email']);
        
        // Clear normal auth
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}
