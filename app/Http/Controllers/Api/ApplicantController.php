<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreApplicantRequest;
use App\Http\Requests\UpdateApplicantRequest;
use App\Models\Applicant;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ApplicantController extends Controller
{
    private function normalizeJsonField(mixed $value): mixed
    {
        if (!is_string($value)) {
            return $value;
        }

        $trimmed = trim($value);
        if ($trimmed === '') {
            return null;
        }

        try {
            return json_decode($trimmed, true, 512, JSON_THROW_ON_ERROR);
        } catch (\JsonException $e) {
            return $value;
        }
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Applicant::query()
                ->orderBy('last_name')
                ->orderBy('first_name')
                ->paginate(25),
        ]);
    }

    public function store(StoreApplicantRequest $request): JsonResponse
    {
        $payload = $request->validated();
        $payload['family_background'] = $this->normalizeJsonField($payload['family_background'] ?? null);
        $payload['educational_background'] = $this->normalizeJsonField($payload['educational_background'] ?? null);
        $payload['civil_service_eligibility'] = $this->normalizeJsonField($payload['civil_service_eligibility'] ?? null);
        $payload['work_experience'] = $this->normalizeJsonField($payload['work_experience'] ?? null);
        $payload['voluntary_work'] = $this->normalizeJsonField($payload['voluntary_work'] ?? null);
        $payload['questions_34_40'] = $this->normalizeJsonField($payload['questions_34_40'] ?? null);
        $payload['references'] = $this->normalizeJsonField($payload['references'] ?? null);

        if ($request->hasFile('photo')) {
            $payload['photo_path'] = Storage::disk('public')->putFile('applicant-photos', $request->file('photo'));
        }
        $payload['applicant_guid'] = (string) Str::uuid();

        $applicant = null;

        DB::transaction(function () use (&$applicant, $payload) {
            $attempts = 0;

            while ($attempts < 5) {
                $attempts++;

                $year = (string) now()->year;
                $prefix = 'CPDS-'.$year.'-';

                $latest = Applicant::query()
                    ->where('application_id', 'like', $prefix.'%')
                    ->lockForUpdate()
                    ->orderBy('application_id', 'desc')
                    ->value('application_id');

                $nextSeq = 1;
                if (is_string($latest) && preg_match('/^CPDS-\d{4}-(\d{6})$/', $latest, $m)) {
                    $nextSeq = ((int) $m[1]) + 1;
                }

                $payloadWithId = $payload;
                $payloadWithId['application_id'] = $prefix.str_pad((string) $nextSeq, 6, '0', STR_PAD_LEFT);

                try {
                    $applicant = Applicant::create($payloadWithId);
                    return;
                } catch (\Illuminate\Database\QueryException $e) {
                    $sqlState = $e->errorInfo[0] ?? null;
                    $errorCode = $e->errorInfo[1] ?? null;

                    if ($sqlState === '23000' || $errorCode === 2601 || $errorCode === 2627) {
                        continue;
                    }

                    throw $e;
                }
            }

            throw new \RuntimeException('Failed to generate unique application_id.');
        });

        return response()->json([
            'application_id' => $applicant?->application_id,
            'data' => $applicant,
        ], 201);
    }

    public function show(Applicant $applicant): JsonResponse
    {
        return response()->json([
            'data' => $applicant,
        ]);
    }

    public function update(UpdateApplicantRequest $request, Applicant $applicant): JsonResponse
    {
        $payload = $request->validated();
        $payload['family_background'] = $this->normalizeJsonField($payload['family_background'] ?? null);
        $payload['educational_background'] = $this->normalizeJsonField($payload['educational_background'] ?? null);
        $payload['civil_service_eligibility'] = $this->normalizeJsonField($payload['civil_service_eligibility'] ?? null);
        $payload['work_experience'] = $this->normalizeJsonField($payload['work_experience'] ?? null);
        $payload['voluntary_work'] = $this->normalizeJsonField($payload['voluntary_work'] ?? null);
        $payload['questions_34_40'] = $this->normalizeJsonField($payload['questions_34_40'] ?? null);
        $payload['references'] = $this->normalizeJsonField($payload['references'] ?? null);

        if ($request->hasFile('photo')) {
            $payload['photo_path'] = Storage::disk('public')->putFile('applicant-photos', $request->file('photo'));
        }

        $applicant->fill($payload);
        $applicant->save();

        return response()->json([
            'data' => $applicant,
        ]);
    }
}
