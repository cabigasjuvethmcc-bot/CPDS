<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateEmployeeRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $employeeId = $this->route('employee');
        if (is_object($employeeId) && method_exists($employeeId, 'getKey')) {
            $employeeId = $employeeId->getKey();
        }

        return [
            'employee_id' => ['sometimes', 'required', 'string', 'max:20', Rule::unique('employees', 'employee_id')->ignore($employeeId)],
            'first_name' => ['sometimes', 'required', 'string', 'max:50'],
            'last_name' => ['sometimes', 'required', 'string', 'max:50'],
            'middle_name' => ['nullable', 'string', 'max:50'],
            'email' => ['sometimes', 'required', 'email', 'max:255', Rule::unique('employees', 'email')->ignore($employeeId)],
            'phone' => ['nullable', 'string', 'max:20'],
            'department_id' => ['sometimes', 'required', 'integer', 'exists:departments,id'],
            'position' => ['sometimes', 'required', 'string', 'max:100'],
            'grade_level' => ['nullable', 'string', 'max:10'],
            'date_hired' => ['sometimes', 'required', 'date'],
            'employment_status' => ['sometimes', 'in:active,inactive,suspended,retired'],
            'address' => ['nullable', 'string', 'max:255'],
            'city' => ['nullable', 'string', 'max:50'],
            'state' => ['nullable', 'string', 'max:50'],
            'postal_code' => ['nullable', 'string', 'max:20'],
        ];
    }
}
