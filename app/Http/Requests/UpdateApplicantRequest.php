<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateApplicantRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $applicantId = $this->route('applicant');
        if (is_object($applicantId) && method_exists($applicantId, 'getKey')) {
            $applicantId = $applicantId->getKey();
        }

        $applicantModel = $this->route('applicant');
        $applicantNumericId = is_object($applicantModel) ? $applicantModel->id : null;

        return [
            'last_name' => ['sometimes', 'required', 'string', 'max:100'],
            'first_name' => ['sometimes', 'required', 'string', 'max:100'],
            'middle_name' => ['nullable', 'string', 'max:100'],
            'suffix' => ['nullable', 'string', 'max:20'],

            'birth_date' => ['sometimes', 'nullable', 'date'],
            'place_of_birth' => ['sometimes', 'nullable', 'string', 'max:200'],
            'sex' => ['sometimes', 'nullable', 'string', 'max:20'],
            'civil_status' => ['sometimes', 'nullable', 'string', 'max:30'],
            'nationality' => ['sometimes', 'nullable', 'string', 'max:60'],

            'height_m' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:3'],
            'weight_kg' => ['sometimes', 'nullable', 'numeric', 'min:0', 'max:500'],
            'blood_type' => ['sometimes', 'nullable', 'string', 'max:10'],
            'umid_id_no' => ['sometimes', 'nullable', 'string', 'max:30'],
            'pagibig_no' => ['sometimes', 'nullable', 'string', 'max:30'],
            'philsys_psn' => ['sometimes', 'nullable', 'string', 'max:30'],
            'tin_no' => ['sometimes', 'nullable', 'string', 'max:30'],
            'agency_employee_no' => ['sometimes', 'nullable', 'string', 'max:30'],

            'family_background' => ['sometimes', 'nullable'],
            'educational_background' => ['sometimes', 'nullable'],
            'civil_service_eligibility' => ['sometimes', 'nullable'],
            'work_experience' => ['sometimes', 'nullable'],
            'voluntary_work' => ['sometimes', 'nullable'],

            'email' => ['sometimes', 'nullable', 'email', 'max:254', Rule::unique('applicants', 'email')->ignore($applicantNumericId)],
            'mobile_no' => ['sometimes', 'nullable', 'string', 'max:30'],
            'telephone_no' => ['sometimes', 'nullable', 'string', 'max:30'],
            'contact_preference' => ['sometimes', 'nullable', 'string', 'max:30'],

            'address_line1' => ['sometimes', 'nullable', 'string', 'max:200'],
            'address_line2' => ['sometimes', 'nullable', 'string', 'max:200'],
            'city' => ['sometimes', 'nullable', 'string', 'max:100'],
            'province' => ['sometimes', 'nullable', 'string', 'max:100'],
            'postal_code' => ['sometimes', 'nullable', 'string', 'max:20'],

            'has_disability' => ['sometimes', 'nullable', 'boolean'],
            'disability_details' => ['sometimes', 'nullable', 'string', 'max:255'],
            'is_solo_parent' => ['sometimes', 'nullable', 'boolean'],
            'emergency_contact_name' => ['sometimes', 'nullable', 'string', 'max:150'],
            'emergency_contact_relationship' => ['sometimes', 'nullable', 'string', 'max:100'],
            'emergency_contact_mobile' => ['sometimes', 'nullable', 'string', 'max:30'],

            'questions_34_40' => ['sometimes', 'nullable'],
            'references' => ['sometimes', 'nullable'],

            'consent_agreed' => ['sometimes', 'nullable', 'boolean'],
            'government_id_no' => ['sometimes', 'nullable', 'string', 'max:60'],
            'government_id_issued_date' => ['sometimes', 'nullable', 'date'],
            'photo_path' => ['sometimes', 'nullable', 'string', 'max:255'],
            'photo' => ['sometimes', 'nullable', 'file', 'image', 'mimes:jpg,jpeg,png', 'max:5120'],
        ];
    }
}
