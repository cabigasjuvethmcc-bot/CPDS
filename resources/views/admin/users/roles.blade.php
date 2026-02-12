<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage User Roles - CPDS Admin</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .navbar { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .container { max-width: 1200px; margin: 0 auto; padding: 2rem; }
        .table { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08); }
        .table table { width: 100%; border-collapse: collapse; }
        .table th, .table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
        .table th { background: #f8f9fa; font-weight: 600; }
        .role-badge { background: #667eea; color: white; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; }
        .admin-badge { background: #ff6b6b; }
        .alert { padding: 1rem; border-radius: 5px; margin-bottom: 1rem; }
        .alert-error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
    </style>
</head>
<body>
    <nav class="navbar">
        <h1>Manage User Roles</h1>
        <a href="{{ route('admin.dashboard') }}" class="btn">Back to Dashboard</a>
    </nav>
    
    <div class="container">
        <h2>User Roles Management</h2>
        <p style="color: #666; margin: 1rem 0;">Manage user roles and permissions for the CPDS system.</p>
        
        @if(isset($error))
            <div class="alert alert-error">{{ $error }}</div>
        @endif
        
        <div class="table">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Current Role</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @if($users->isNotEmpty())
                        @foreach($users as $user)
                            <tr>
                                <td>{{ $user->id }}</td>
                                <td>{{ $user->name }}</td>
                                <td>{{ $user->email }}</td>
                                <td>
                                    @if($user->id === 1)
                                        <span class="role-badge admin-badge">Administrator</span>
                                    @else
                                        <span class="role-badge">User</span>
                                    @endif
                                </td>
                                <td>
                                    <button class="btn" style="font-size: 0.8rem; padding: 0.5rem 1rem;">Edit Role</button>
                                </td>
                            </tr>
                        @endforeach
                    @else
                        <tr>
                            <td colspan="5" style="text-align: center; padding: 2rem;">No users found</td>
                        </tr>
                    @endif
                </tbody>
            </table>
        </div>
        
        <div style="margin-top: 2rem; padding: 1rem; background: #f8f9fa; border-radius: 5px;">
            <h3>Role Information</h3>
            <ul style="margin-top: 0.5rem; color: #666;">
                <li><strong>Administrator:</strong> Full access to all system features and user management (User ID 1 only)</li>
                <li><strong>User:</strong> Basic access to personal data sheet functionality</li>
                <li>Only the user with ID 1 has administrator privileges</li>
            </ul>
        </div>
    </div>
</body>
</html>
