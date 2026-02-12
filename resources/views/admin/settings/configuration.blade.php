<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>System Configuration - CPDS Admin</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .navbar { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .container { max-width: 1000px; margin: 0 auto; padding: 2rem; }
        .config-card { background: white; padding: 2rem; border-radius: 10px; box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08); margin-bottom: 2rem; }
        .config-card h3 { color: #333; margin-bottom: 1.5rem; }
        .config-item { display: flex; justify-content: space-between; align-items: center; padding: 1rem 0; border-bottom: 1px solid #eee; }
        .config-item:last-child { border-bottom: none; }
        .config-label { font-weight: 500; color: #555; }
        .config-value { font-family: 'Courier New', monospace; background: #f8f9fa; padding: 0.5rem 1rem; border-radius: 5px; color: #333; }
        .btn { background: #667eea; color: white; padding: 0.5rem 1rem; border: none; border-radius: 5px; text-decoration: none; display: inline-block; }
        .btn:hover { background: #5a67d8; }
        .alert { padding: 1rem; border-radius: 5px; margin-bottom: 1rem; }
        .alert-error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
        .section-title { color: #667eea; font-size: 1.2rem; margin-bottom: 1rem; font-weight: 600; }
    </style>
</head>
<body>
    <nav class="navbar">
        <h1>System Configuration</h1>
        <a href="{{ route('admin.dashboard') }}" class="btn">Back to Dashboard</a>
    </nav>
    
    <div class="container">
        <h2>System Configuration</h2>
        <p style="color: #666; margin-bottom: 2rem;">View and manage CPDS system configuration settings.</p>
        
        @if(isset($error))
            <div class="alert alert-error">{{ $error }}</div>
        @endif
        
        <div class="config-card">
            <h3>Application Settings</h3>
            <div class="section-title">General Configuration</div>
            <div class="config-item">
                <span class="config-label">Application Name</span>
                <span class="config-value">{{ $config['app_name'] ?? 'N/A' }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Environment</span>
                <span class="config-value">{{ $config['app_env'] ?? 'N/A' }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Debug Mode</span>
                <span class="config-value">{{ $config['app_debug'] ? 'Enabled' : 'Disabled' }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Application URL</span>
                <span class="config-value">{{ $config['app_url'] ?? 'N/A' }}</span>
            </div>
        </div>
        
        <div class="config-card">
            <h3>Database Configuration</h3>
            <div class="section-title">Database Connection</div>
            <div class="config-item">
                <span class="config-label">Connection Type</span>
                <span class="config-value">{{ $config['database_connection'] ?? 'N/A' }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Database Host</span>
                <span class="config-value">{{ $config['database_host'] ?? 'N/A' }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Database Port</span>
                <span class="config-value">{{ $config['database_port'] ?? 'N/A' }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Database Name</span>
                <span class="config-value">{{ $config['database_name'] ?? 'N/A' }}</span>
            </div>
        </div>
        
        <div class="config-card">
            <h3>System Information</h3>
            <div class="section-title">Environment Details</div>
            <div class="config-item">
                <span class="config-label">Laravel Version</span>
                <span class="config-value">{{ app()->version() }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">PHP Version</span>
                <span class="config-value">{{ PHP_VERSION }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Server Time</span>
                <span class="config-value">{{ now()->format('Y-m-d H:i:s') }}</span>
            </div>
            <div class="config-item">
                <span class="config-label">Timezone</span>
                <span class="config-value">{{ config('app.timezone') }}</span>
            </div>
        </div>
        
        <div style="margin-top: 2rem; text-align: center;">
            <a href="/test-db" class="btn" style="margin-right: 1rem;">Test Database Connection</a>
            <a href="{{ route('admin.settings.backup') }}" class="btn">Backup & Restore</a>
        </div>
    </div>
</body>
</html>
