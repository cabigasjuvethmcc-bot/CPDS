<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateServiceRequest extends FormRequest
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
        $serviceId = $this->route('service');
        if (is_object($serviceId) && method_exists($serviceId, 'getKey')) {
            $serviceId = $serviceId->getKey();
        }

        return [
            'name' => ['sometimes', 'required', 'string', 'max:100'],
            'code' => ['sometimes', 'required', 'string', 'max:20', Rule::unique('services', 'code')->ignore($serviceId)],
            'description' => ['sometimes', 'required', 'string'],
            'department_id' => ['sometimes', 'required', 'integer', 'exists:departments,id'],
            'status' => ['sometimes', 'in:active,inactive,under_review'],
            'processing_fee' => ['sometimes', 'numeric', 'min:0'],
            'processing_days' => ['sometimes', 'integer', 'min:1'],
            'requirements' => ['nullable', 'array'],
            'procedures' => ['nullable', 'string'],
            'is_online_applicable' => ['sometimes', 'boolean'],
        ];
    }
}
