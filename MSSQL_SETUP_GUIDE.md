# MSSQL Setup Guide for Laravel CPDS Application

## Current Status
The Laravel application is currently configured to use SQLite for development. To switch to MSSQL for production, follow these steps:

## Prerequisites
1. Microsoft SQL Server installed and running
2. SQL Server Management Studio (SSMS) for database management
3. PHP SQL Server drivers installed

## Step 1: Install PHP SQL Server Drivers

### For Windows with XAMPP:
1. Download the Microsoft Drivers for PHP for SQL Server from: https://learn.microsoft.com/en-us/sql/connect/php/download-drivers-php-sql-server
2. Choose the appropriate version for your PHP version (check with `php -v`)
3. Extract the downloaded file
4. Copy the appropriate DLL files to your PHP extensions folder (typically `C:\xampp\php\ext`)
   - For PHP 8.x: `php_pdo_sqlsrv.dll` and `php_sqlsrv.dll`
5. Edit your `php.ini` file and add these lines:
   ```ini
   extension=php_pdo_sqlsrv.dll
   extension=php_sqlsrv.dll
   ```
6. Restart Apache

### Verify Installation:
```bash
php -m | findstr sqlsrv
```

## Step 2: Create Database in MSSQL
1. Open SQL Server Management Studio (SSMS)
2. Connect to your SQL Server instance
3. Create a new database named `cpds_gov`
4. Create a SQL user with appropriate permissions or use `sa` account

## Step 3: Update Laravel Configuration
Update your `.env` file with MSSQL configuration:

```env
DB_CONNECTION=sqlsrv
DB_HOST=localhost
DB_PORT=1433
DB_DATABASE=cpds_gov
DB_USERNAME=sa
DB_PASSWORD=your-mssql-password-here
```

## Step 4: Run Migrations
```bash
php artisan migrate:fresh
```

## Step 5: Test Connection
```bash
php artisan tinker
>>> DB::connection()->getPdo();
```

## Troubleshooting
- **"could not find driver"**: SQL Server drivers not properly installed
- **Connection refused**: SQL Server not running or wrong port
- **Login failed**: Incorrect credentials or user permissions

## Additional Configuration
For production, consider updating these settings in `config/database.php`:

```php
'sqlsrv' => [
    'driver' => 'sqlsrv',
    'url' => env('DB_URL'),
    'host' => env('DB_HOST', 'localhost'),
    'port' => env('DB_PORT', '1433'),
    'database' => env('DB_DATABASE', 'laravel'),
    'username' => env('DB_USERNAME', 'root'),
    'password' => env('DB_PASSWORD', ''),
    'charset' => env('DB_CHARSET', 'utf8'),
    'prefix' => '',
    'prefix_indexes' => true,
    'encrypt' => env('DB_ENCRYPT', 'yes'),
    'trust_server_certificate' => env('DB_TRUST_SERVER_CERTIFICATE', 'false'),
],
```
