<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class Employee extends Model
{
    protected $fillable = [
        'employee_id',
        'first_name',
        'last_name',
        'middle_name',
        'email',
        'phone',
        'department_id',
        'position',
        'grade_level',
        'date_hired',
        'employment_status',
        'address',
        'city',
        'state',
        'postal_code',
    ];

    protected $casts = [
        'date_hired' => 'date',
    ];

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }
}
