<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class SystemSettingsController extends Controller
{
    public function configuration()
    {
        try {
            $config = [
                'app_name' => config('app.name'),
                'app_env' => config('app.env'),
                'app_debug' => config('app.debug'),
                'app_url' => config('app.url'),
                'database_connection' => config('database.default'),
                'database_host' => config('database.connections.' . config('database.default') . '.host'),
                'database_port' => config('database.connections.' . config('database.default') . '.port'),
                'database_name' => config('database.connections.' . config('database.default') . '.database'),
            ];
            
            return view('admin.settings.configuration', compact('config'));
        } catch (\Exception $e) {
            return view('admin.settings.configuration', ['config' => [], 'error' => 'Failed to load configuration']);
        }
    }

    public function backup()
    {
        return view('admin.settings.backup');
    }

    public function createBackup()
    {
        try {
            $backupPath = storage_path('app/backups');
            if (!File::exists($backupPath)) {
                File::makeDirectory($backupPath, 0755, true);
            }

            $filename = 'backup_' . date('Y_m_d_His') . '.sql';
            $filepath = $backupPath . '/' . $filename;

            // For SQL Server, we'll create a simple backup script
            $connection = DB::connection();
            $databaseName = $connection->getDatabaseName();
            
            // Create a simple backup by exporting data (basic implementation)
            $tables = ['users', 'applicants', 'employees', 'departments'];
            $sql = "-- Database Backup: {$databaseName}\n";
            $sql .= "-- Created: " . date('Y-m-d H:i:s') . "\n\n";

            foreach ($tables as $table) {
                try {
                    $data = DB::table($table)->get();
                    if ($data->isNotEmpty()) {
                        $sql .= "-- Data for table: {$table}\n";
                        foreach ($data as $row) {
                            $sql .= "INSERT INTO {$table} VALUES (" . implode(',', array_map(function($value) {
                                return is_null($value) ? 'NULL' : "'" . addslashes($value) . "'";
                            }, (array)$row)) . ");\n";
                        }
                        $sql .= "\n";
                    }
                } catch (\Exception $e) {
                    $sql .= "-- Error exporting table {$table}: " . $e->getMessage() . "\n\n";
                }
            }

            File::put($filepath, $sql);

            return redirect()->back()->with('success', 'Backup created successfully: ' . $filename);
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Failed to create backup: ' . $e->getMessage());
        }
    }

    public function restore(Request $request)
    {
        $request->validate([
            'backup_file' => 'required|file|mimes:sql,txt'
        ]);

        try {
            $file = $request->file('backup_file');
            $content = File::get($file->getPathname());
            
            // Execute SQL statements (basic implementation)
            $statements = array_filter(array_map('trim', explode(';', $content)));
            
            DB::beginTransaction();
            foreach ($statements as $statement) {
                if (!empty($statement) && !str_starts_with($statement, '--')) {
                    DB::statement($statement);
                }
            }
            DB::commit();

            return redirect()->back()->with('success', 'Database restored successfully');
        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->with('error', 'Failed to restore database: ' . $e->getMessage());
        }
    }
}
