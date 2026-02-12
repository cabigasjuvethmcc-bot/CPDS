<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pending Applications - CPDS Admin</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .navbar { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .container { max-width: 1200px; margin: 0 auto; padding: 2rem; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
        .btn { background: #667eea; color: white; padding: 0.5rem 1rem; border: none; border-radius: 5px; text-decoration: none; display: inline-block; }
        .btn:hover { background: #5a67d8; }
        .btn-success { background: #28a745; }
        .btn-success:hover { background: #218838; }
        .btn-danger { background: #dc3545; }
        .btn-danger:hover { background: #c82333; }
        .table { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08); }
        .table table { width: 100%; border-collapse: collapse; }
        .table th, .table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; }
        .table th { background: #f8f9fa; font-weight: 600; }
        .status-badge { background: #fff3cd; color: #856404; padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.8rem; font-weight: 500; }
        .alert { padding: 1rem; border-radius: 5px; margin-bottom: 1rem; }
        .alert-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        .alert-error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
        .actions { display: flex; gap: 0.5rem; }
    </style>
</head>
<body>
    <nav class="navbar">
        <h1>Pending Applications</h1>
        <a href="{{ route('admin.dashboard') }}" class="btn">Back to Dashboard</a>
    </nav>
    
    <div class="container">
        <div class="header">
            <h2>Pending Applications</h2>
            <div>
                <a href="{{ route('admin.applicants.index') }}" class="btn">All Applicants</a>
                <a href="{{ route('admin.applicants.approved') }}" class="btn">Approved</a>
            </div>
        </div>
        
        @if(session('success'))
            <div class="alert alert-success">{{ session('success') }}</div>
        @endif
        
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
                        <th>Applied Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    @if($applicants->isNotEmpty())
                        @foreach($applicants as $applicant)
                            <tr>
                                <td>{{ $applicant->id }}</td>
                                <td>{{ $applicant->name ?? 'N/A' }}</td>
                                <td>{{ $applicant->email ?? 'N/A' }}</td>
                                <td>{{ $applicant->created_at?->format('Y-m-d H:i') ?? 'N/A' }}</td>
                                <td>
                                    <div class="actions">
                                        <form method="POST" action="{{ route('admin.applicants.approve', $applicant->id) }}" style="display: inline;">
                                            @csrf
                                            <button type="submit" class="btn btn-success" style="font-size: 0.8rem; padding: 0.5rem 1rem;">Approve</button>
                                        </form>
                                        <form method="POST" action="{{ route('admin.applicants.reject', $applicant->id) }}" style="display: inline;">
                                            @csrf
                                            <button type="submit" class="btn btn-danger" style="font-size: 0.8rem; padding: 0.5rem 1rem;">Reject</button>
                                        </form>
                                    </div>
                                </td>
                            </tr>
                        @endforeach
                    @else
                        <tr>
                            <td colspan="5" style="text-align: center; padding: 2rem;">No pending applications found</td>
                        </tr>
                    @endif
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>
