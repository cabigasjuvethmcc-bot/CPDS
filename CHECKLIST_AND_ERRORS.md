# Laravel + MSSQL + React: Checklist & Common Errors Guide

## Laravel Checklist

### Pre-Installation
- [ ] PHP 8.2+ installed (`php -v`)
- [ ] Composer installed (`composer --version`)
- [ ] Required PHP extensions: mbstring, openssl, pdo, tokenizer, xml, ctype, json, bcmath, fileinfo
- [ ] Web server (Apache/Nginx) configured
- [ ] Database permissions for migrations

### Setup Commands
```bash
# Install dependencies
composer install

# Environment setup
cp .env.example .env
php artisan key:generate

# Database setup
php artisan migrate:fresh

# Frontend setup
npm install
npm run build

# Start development servers
php artisan serve
npm run dev
```

### Configuration Files
- [ ] `.env` configured with database credentials
- [ ] `config/app.php` timezone and locale set
- [ ] `config/database.php` database connection configured
- [ ] `storage/` and `bootstrap/cache/` directories writable
- [ ] `public/` directory web-accessible

### Common Laravel Errors & Solutions

#### 1. "could not find driver" Error
**Cause**: Missing database driver or incorrect PHP extensions
**Solution**:
```bash
# Check installed extensions
php -m | grep -E "(pdo|mysql|sqlsrv)"

# Install missing extensions
# For MySQL: apt-get install php-mysql (Ubuntu)
# For MSSQL: Install SQL Server drivers (see MSSQL section)
```

#### 2. "No application encryption key has been specified"
**Cause**: Missing APP_KEY in .env
**Solution**:
```bash
php artisan key:generate
```

#### 3. "SQLSTATE[HY000] [2002] Connection refused"
**Cause**: Database server not running or wrong credentials
**Solution**:
- Verify database server is running
- Check DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD in .env
- Test connection manually: `mysql -h host -u user -p`

#### 4. "The storage directory is not writable"
**Cause**: Incorrect file permissions
**Solution**:
```bash
# Linux/Mac
chmod -R 775 storage bootstrap/cache
chown -R www-data:www-data storage bootstrap/cache

# Windows: Ensure IIS/Apache has write permissions
```

#### 5. "Class 'View' not found" or similar autoloader issues
**Cause**: Composer autoloader not updated
**Solution**:
```bash
composer dump-autoload
php artisan config:clear
php artisan cache:clear
```

#### 6. "Target class [Controller] does not exist"
**Cause**: Controller not created or namespace issue
**Solution**:
```bash
php artisan make:controller YourController
# Check namespace in controller file matches directory structure
```

#### 7. "419 Page Expired" CSRF Token Error
**Cause**: Missing CSRF token or session issues
**Solution**:
- Add `@csrf` directive to forms
- Check `SESSION_DRIVER` in .env
- Clear session cache: `php artisan session:table && php artisan migrate`

---

## MSSQL Checklist

### Prerequisites
- [ ] Microsoft SQL Server installed and running
- [ ] SQL Server Management Studio (SSMS) available
- [ ] PHP SQL Server drivers installed
- [ ] TCP/IP enabled in SQL Server Configuration
- [ ] SQL Server Browser service running
- [ ] Firewall allows port 1433 (or custom port)

### PHP SQL Server Drivers Installation

#### Windows (XAMPP):
```bash
# 1. Download drivers from Microsoft
# https://learn.microsoft.com/en-us/sql/connect/php/download-drivers-php-sql-server

# 2. Copy DLLs to PHP ext folder
# php_pdo_sqlsrv.dll, php_sqlsrv.dll to C:\xampp\php\ext\

# 3. Edit php.ini
extension=php_pdo_sqlsrv.dll
extension=php_sqlsrv.dll

# 4. Restart Apache
# 5. Verify installation
php -m | findstr sqlsrv
```

#### Linux:
```bash
# Ubuntu/Debian
sudo apt-get install php-sqlsrv

# Verify
php -m | grep sqlsrv
```

### Laravel Configuration
```env
DB_CONNECTION=sqlsrv
DB_HOST=localhost
DB_PORT=1433
DB_DATABASE=your_database_name
DB_USERNAME=your_username
DB_PASSWORD=your_password
```

### Common MSSQL Errors & Solutions

#### 1. "could not find driver"
**Cause**: SQL Server PHP drivers not installed
**Solution**: Install appropriate drivers for your PHP version and OS

#### 2. "SQLSTATE[08001] [Microsoft][ODBC Driver 17 for SQL Server]TCP Provider: No connection could be made"
**Cause**: Network connectivity or SQL Server configuration issue
**Solution**:
```bash
# Test connection with telnet
telnet localhost 1433

# Check SQL Server Configuration Manager
# Enable TCP/IP protocol
# Ensure SQL Server Browser service is running
# Check Windows Firewall settings
```

#### 3. "SQLSTATE[28000] [Microsoft][ODBC Driver 17 for SQL Server][SQL Server]Login failed for user"
**Cause**: Authentication credentials incorrect or user doesn't exist
**Solution**:
- Verify username/password in .env
- Create SQL Server user with proper permissions
- Check if SQL Server is in mixed authentication mode

#### 4. "SQLSTATE[IMSSP]: This extension requires the Microsoft ODBC Driver for SQL Server"
**Cause**: Missing ODBC driver
**Solution**:
```bash
# Windows: Install Microsoft ODBC Driver for SQL Server
# Linux: sudo apt-get install msodbcsql17
```

#### 5. Migration Issues with Data Types
**Cause**: MSSQL doesn't support some MySQL-specific data types
**Solution**:
- Use Laravel's schema builder with MSSQL-compatible types
- Avoid ENUM types (use string with constraints)
- Use `text()` instead of `longText()`

#### 6. "String data, right truncation"
**Cause**: Data exceeds column length
**Solution**:
- Increase column size in migrations
- Add validation rules to limit input length

---

## React Checklist

### Prerequisites
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm or yarn installed (`npm --version`)
- [ ] Vite configured (as per package.json)
- [ ] Laravel Vite plugin installed

### Setup Commands
```bash
# Install dependencies
npm install

# Development server
npm run dev

# Production build
npm run build
```

### Configuration Files
- [ ] `vite.config.js` properly configured
- [ ] `resources/js/app.jsx` entry point exists
- [ ] `package.json` scripts configured
- [ ] Tailwind CSS configured (if used)

### Common React Errors & Solutions

#### 1. "Module not found: Can't resolve 'react'"
**Cause**: React not installed or dependency issue
**Solution**:
```bash
npm install react react-dom
# Or
npm install
```

#### 2. "Vite: Invalid URL" or "Target container is not a DOM element"
**Cause**: Vite dev server not running or incorrect mounting
**Solution**:
```bash
# Start Vite dev server
npm run dev

# Check blade template has proper div
# <div id="app"></div>
```

#### 3. "Uncaught ReferenceError: process is not defined"
**Cause**: Vite doesn't automatically provide process.env
**Solution**:
```javascript
// vite.config.js
export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.jsx'],
            refresh: true,
        }),
        react(),
    ],
    define: {
        'process.env': process.env
    }
});
```

#### 4. "Failed to load resource: the server responded with a status of 404"
**Cause**: Asset not built or incorrect path
**Solution**:
```bash
# Build assets
npm run build

# Clear Laravel cache
php artisan cache:clear
php artisan view:clear
```

#### 5. "React Refresh runtime was not loaded"
**Cause**: HMR (Hot Module Replacement) issue
**Solution**:
- Ensure `@vite('resources/js/app.jsx')` is in blade template
- Check Vite dev server is running
- Clear browser cache

#### 6. "Cannot access 'axios' before initialization"
**Cause**: Import order or circular dependencies
**Solution**:
```javascript
// Ensure proper import order
import axios from 'axios';
// Place at top of file, not inside functions
```

#### 7. "TypeError: Cannot read properties of undefined (reading 'map')"
**Cause**: Trying to map over undefined/null data
**Solution**:
```javascript
// Add null checks
{data && data.map(item => ...)}
// Or use optional chaining
{data?.map(item => ...)}
```

---

## Integrated Development Workflow

### Daily Development Commands
```bash
# Terminal 1: Laravel
php artisan serve

# Terminal 2: Vite
npm run dev

# Terminal 3: Queue (if needed)
php artisan queue:work

# Terminal 4: Logs (if needed)
php artisan pail
```

### Production Deployment Checklist
- [ ] Set `APP_ENV=production` and `APP_DEBUG=false`
- [ ] Run `composer install --optimize-autoloader --no-dev`
- [ ] Run `npm run build`
- [ ] Set proper file permissions
- [ ] Configure web server to point to `/public`
- [ ] Set up database for production
- [ ] Run `php artisan migrate --force`
- [ ] Clear caches: `php artisan config:cache`, `php artisan route:cache`, `php artisan view:cache`

### Debugging Commands
```bash
# Laravel
php artisan tinker          # Interactive shell
php artisan route:list      # Show all routes
php artisan config:cache    # Clear/refresh config cache
php artisan migrate:status  # Check migration status

# Frontend
npm run build              # Build for production
npm run dev                # Development server
```

### Performance Optimization
- [ ] Enable OPcache in PHP
- [ ] Use Laravel caching for frequently accessed data
- [ ] Implement lazy loading for React components
- [ ] Use Laravel Eloquent relationships efficiently
- [ ] Enable database query caching
- [ ] Use CDN for static assets

### Security Checklist
- [ ] Validate all user inputs
- [ ] Use Laravel's CSRF protection
- [ ] Implement proper authentication and authorization
- [ ] Sanitize database queries (use Eloquent ORM)
- [ ] Set secure headers in web server
- [ ] Use HTTPS in production
- [ ] Keep dependencies updated
- [ ] Implement rate limiting for APIs

---

## Quick Troubleshooting Commands

```bash
# Check PHP extensions
php -m | grep -E "(pdo|sqlsrv|mysql)"

# Test database connection
php artisan tinker
>>> DB::connection()->getPdo();

# Clear all Laravel caches
php artisan cache:clear
php artisan config:clear
php artisan route:clear
php artisan view:clear

# Rebuild everything
composer dump-autoload
npm install
npm run build
php artisan migrate:fresh --seed
```

This guide covers the most common issues encountered when working with Laravel, MSSQL, and React together. Keep it handy for quick reference during development!
