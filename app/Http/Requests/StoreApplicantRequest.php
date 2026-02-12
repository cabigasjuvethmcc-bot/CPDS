<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreApplicantRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'last_name' => ['required', 'string', 'max:100'],
            'first_name' => ['required', 'string', 'max:100'],
            'middle_name' => ['nullable', 'string', 'max:100'],
            'suffix' => ['nullable', 'string', 'max:20'],

            'birth_date' => ['nullable', 'date'],
            'place_of_birth' => ['nullable', 'string', 'max:200'],
            'sex' => ['nullable', 'string', 'max:20'],
            'civil_status' => ['nullable', 'string', 'max:30'],
            'nationality' => ['nullable', 'string', 'max:60'],

            'height_m' => ['nullable', 'numeric', 'min:0', 'max:3'],
            'weight_kg' => ['nullable', 'numeric', 'min:0', 'max:500'],
            'blood_type' => ['nullable', 'string', 'max:10'],
            'umid_id_no' => ['nullable', 'string', 'max:30'],
            'pagibig_no' => ['nullable', 'string', 'max:30'],
            'philsys_psn' => ['nullable', 'string', 'max:30'],
            'tin_no' => ['nullable', 'string', 'max:30'],
            'agency_employee_no' => ['nullable', 'string', 'max:30'],

            'family_background' => ['nullable'],
            'educational_background' => ['nullable'],
            'civil_service_eligibility' => ['nullable'],
            'work_experience' => ['nullable'],
            'voluntary_work' => ['nullable'],

            'email' => ['nullable', 'email', 'max:254', 'unique:applicants,email'],
            'mobile_no' => ['nullable', 'string', 'max:30'],
            'telephone_no' => ['nullable', 'string', 'max:30'],
            'contact_preference' => ['nullable', 'string', 'max:30'],

            'address_line1' => ['nullable', 'string', 'max:200'],
            'address_line2' => ['nullable', 'string', 'max:200'],
            'city' => ['nullable', 'string', 'max:100'],
            'province' => ['nullable', 'string', 'max:100'],
            'postal_code' => ['nullable', 'string', 'max:20'],

            'has_disability' => ['nullable', 'boolean'],
            'disability_details' => ['nullable', 'string', 'max:255'],
            'is_solo_parent' => ['nullable', 'boolean'],
            'emergency_contact_name' => ['nullable', 'string', 'max:150'],
            'emergency_contact_relationship' => ['nullable', 'string', 'max:100'],
            'emergency_contact_mobile' => ['nullable', 'string', 'max:30'],

            'questions_34_40' => ['nullable'],
            'references' => ['nullable'],

            'consent_agreed' => ['nullable', 'boolean'],
            'government_id_no' => ['nullable', 'string', 'max:60'],
            'government_id_issued_date' => ['nullable', 'date'],
            'photo_path' => ['nullable', 'string', 'max:255'],
            'photo' => ['nullable', 'file', 'image', 'mimes:jpg,jpeg,png', 'max:5120'],
        ];
    }
}
