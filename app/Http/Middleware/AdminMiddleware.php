<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class AdminMiddleware
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure(\Illuminate\Http\Request): (\Illuminate\Http\Response|\Illuminate\Http\RedirectResponse)  $next
     * @return \Illuminate\Http\Response|\Illuminate\Http\RedirectResponse
     */
    public function handle(Request $request, Closure $next)
    {
        Log::info('AdminMiddleware check', [
            'auth_check' => Auth::check(),
            'session_admin' => session('admin_authenticated'),
            'user_id' => Auth::id(),
        ]);
        
        // Check if user is authenticated via Laravel Auth OR admin session
        $isAdminAuthenticated = Auth::check() && Auth::user()->id === 1;
        $isAdminViaSession = session('admin_authenticated') === true;
        
        if (!$isAdminAuthenticated && !$isAdminViaSession) {
            Log::info('AdminMiddleware: redirecting to login');
            return redirect('/login');
        }

        return $next($request);
    }
}
