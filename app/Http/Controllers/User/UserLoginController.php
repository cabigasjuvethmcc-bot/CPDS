<?php

namespace App\Http\Controllers\User;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class UserLoginController extends Controller
{
    /**
     * Display the user login page.
     */
    public function showLoginForm()
    {
        return view('user.login');
    }

    /**
     * Handle an incoming user authentication request.
     */
    public function login(Request $request)
    {
        $request->validate([
            'email' => ['required', 'string', 'email'],
            'password' => ['required', 'string'],
        ]);

        // Authenticate user
        if (Auth::attempt($request->only('email', 'password'), $request->boolean('remember'))) {
            $request->session()->regenerate();
            
            // Prevent admin (user ID 1) from accessing user login
            if (Auth::user()->id === 1) {
                Auth::logout();
                throw ValidationException::withMessages([
                    'email' => ['Administrators should use the admin login page.'],
                ]);
            }
            
            return redirect()->intended(route('user.dashboard'));
        }

        throw ValidationException::withMessages([
            'email' => [trans('auth.failed')],
        ]);
    }

    /**
     * Destroy an authenticated user session.
     */
    public function logout(Request $request)
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }

    /**
     * Display the user dashboard.
     */
    public function dashboard()
    {
        if (!Auth::check()) {
            return redirect('/login');
        }

        // Prevent admin from accessing user dashboard
        if (Auth::user()->id === 1) {
            Auth::logout();
            return redirect('/admin/login');
        }

        return view('user.dashboard', [
            'user' => Auth::user()
        ]);
    }
}
