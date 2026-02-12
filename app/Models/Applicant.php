<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Applicant extends Model
{
    protected $fillable = [
        'applicant_guid',
        'application_id',
        'last_name',
        'first_name',
        'middle_name',
        'suffix',
        'birth_date',
        'place_of_birth',
        'sex',
        'civil_status',
        'nationality',
        'height_m',
        'weight_kg',
        'blood_type',
        'umid_id_no',
        'pagibig_no',
        'philsys_psn',
        'tin_no',
        'agency_employee_no',
        'family_background',
        'educational_background',
        'civil_service_eligibility',
        'work_experience',
        'voluntary_work',
        'email',
        'mobile_no',
        'telephone_no',
        'contact_preference',
        'address_line1',
        'address_line2',
        'city',
        'province',
        'postal_code',

        'has_disability',
        'disability_details',
        'is_solo_parent',
        'emergency_contact_name',
        'emergency_contact_relationship',
        'emergency_contact_mobile',

        'questions_34_40',
        'references',
        'consent_agreed',
        'government_id_no',
        'government_id_issued_date',
        'photo_path',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'has_disability' => 'bool',
        'is_solo_parent' => 'bool',
        'family_background' => 'array',
        'educational_background' => 'array',
        'civil_service_eligibility' => 'array',
        'work_experience' => 'array',
        'voluntary_work' => 'array',
        'questions_34_40' => 'array',
        'references' => 'array',
        'consent_agreed' => 'bool',
        'government_id_issued_date' => 'date',
        'height_m' => 'decimal:2',
        'weight_kg' => 'decimal:2',
    ];

    public function getRouteKeyName(): string
    {
        return 'application_id';
    }
}
