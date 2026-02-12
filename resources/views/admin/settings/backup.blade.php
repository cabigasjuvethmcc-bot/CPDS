<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Backup & Restore - CPDS Admin</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .navbar { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .container { max-width: 1000px; margin: 0 auto; padding: 2rem; }
        .backup-card { background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08); margin-bottom: 2rem; }
        .backup-card h3 { color: #333; margin-bottom: 1.5rem; }
        .btn { background: #667eea; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 5px; text-decoration: none; display: inline-block; cursor: pointer; font-size: 1rem; }
        .btn:hover { background: #5a67d8; }
        .btn-success { background: #28a745; }
        .btn-success:hover { background: #218838; }
        .btn-warning { background: #ffc107; color: #212529; }
        .btn-warning:hover { background: #e0a800; }
        .form-group { margin-bottom: 1.5rem; }
        .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 500; color: #333; }
        .form-group input[type="file"] { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 5px; font-size: 1rem; }
        .alert { padding: 1rem; border-radius: 5px; margin-bottom: 1rem; }
        .alert-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        .alert-error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
        .alert-warning { background: #fff3cd; color: #856404; border: 1px solid #ffeaa7; }
        .warning-box { background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 5px; padding: 1rem; margin-bottom: 1.5rem; }
        .warning-box h4 { color: #856404; margin-bottom: 0.5rem; }
        .warning-box p { color: #856404; margin: 0; }
        .section-description { color: #666; margin-bottom: 1.5rem; line-height: 1.6; }
    </style>
</head>
<body>
    <nav class="navbar">
        <h1>Backup & Restore</h1>
        <a href="{{ route('admin.dashboard') }}" class="btn">Back to Dashboard</a>
    </nav>
    
    <div class="container">
        <h2>Database Backup & Restore</h2>
        <p class="section-description">Create backups of your CPDS database or restore from a previous backup file.</p>
        
        @if(session('success'))
            <div class="alert alert-success">{{ session('success') }}</div>
        @endif
        
        @if(session('error'))
            <div class="alert alert-error">{{ session('error') }}</div>
        @endif
        
        <!-- Backup Section -->
        <div class="backup-card">
            <h3>Create Database Backup</h3>
            <p class="section-description">
                Generate a backup of your current database including all users, applicants, employees, and departments data.
            </p>
            
            <form method="POST" action="{{ route('admin.settings.backup.create') }}">
                @csrf
                <div class="warning-box">
                    <h4>⚠️ Important Notice</h4>
                    <p>Backups will be stored in the storage/app/backups directory. Ensure this directory is writable and regularly clean up old backups to save disk space.</p>
                </div>
                
                <button type="submit" class="btn btn-success">Create Backup Now</button>
            </form>
        </div>
        
        <!-- Restore Section -->
        <div class="backup-card">
            <h3>Restore Database</h3>
            <p class="section-description">
                Restore your database from a previously created backup file. This will overwrite current data.
            </p>
            
            <div class="warning-box">
                <h4>⚠️ Warning</h4>
                <p>Restoring a database will permanently overwrite all current data. This action cannot be undone. Please create a backup before restoring.</p>
            </div>
            
            <form method="POST" action="{{ route('admin.settings.restore') }}" enctype="multipart/form-data">
                @csrf
                <div class="form-group">
                    <label for="backup_file">Select Backup File (.sql)</label>
                    <input type="file" id="backup_file" name="backup_file" accept=".sql,.txt" required>
                </div>
                
                <button type="submit" class="btn btn-warning">Restore Database</button>
            </form>
        </div>
        
        <!-- Information Section -->
        <div class="backup-card">
            <h3>Backup Information</h3>
            <div style="color: #666; line-height: 1.6;">
                <p><strong>What gets backed up:</strong></p>
                <ul style="margin: 1rem 0; padding-left: 2rem;">
                    <li>All user accounts and credentials</li>
                    <li>Applicant records and application status</li>
                    <li>Employee information and profiles</li>
                    <li>Department data and organizational structure</li>
                </ul>
                
                <p><strong>Backup recommendations:</strong></p>
                <ul style="margin: 1rem 0; padding-left: 2rem;">
                    <li>Create backups before major system updates</li>
                    <li>Schedule regular automated backups</li>
                    <li>Store backup files in a secure location</li>
                    <li>Test restore procedures periodically</li>
                </ul>
                
                <p><strong>File format:</strong> Backups are created as SQL files that can be restored using this interface or imported directly into SQL Server Management Studio.</p>
            </div>
        </div>
    </div>
</body>
</html>
