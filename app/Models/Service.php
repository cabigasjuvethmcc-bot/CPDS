<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = [
        'name',
        'code',
        'description',
        'department_id',
        'status',
        'processing_fee',
        'processing_days',
        'requirements',
        'procedures',
        'is_online_applicable',
    ];

    protected $casts = [
        'processing_fee' => 'decimal:2',
        'requirements' => 'array',
        'is_online_applicable' => 'boolean',
    ];

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }
}
