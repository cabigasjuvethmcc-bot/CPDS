import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { getRequest, submitFormData, submitMultipartFormData } from "../services/apiService";

const initialState = {
  lastName: "",
  firstName: "",
  middleName: "",
  suffix: "",
  dateOfBirth: "",
  placeOfBirth: "",
  sex: "",
  civilStatus: "",
  citizenship: "Filipino",
  heightM: "",
  weightKg: "",
  bloodType: "",
  umidIdNo: "",
  pagibigNo: "",
  philsysPsn: "",
  tinNo: "",
  agencyEmployeeNo: "",
  familyBackground: {
    spouse: { lastName: "", firstName: "", middleName: "", suffix: "", occupation: "", employerBusinessName: "", businessAddress: "", telephoneNo: "" },
    father: { lastName: "", firstName: "", middleName: "", suffix: "" },
    mother: { maidenName: "", lastName: "", firstName: "", middleName: "" },
    children: [
      { fullName: "", birthDate: "" },
    ],
  },
  educationalBackground: [
    { level: "Elementary", schoolName: "", degree: "", from: "", to: "", units: "", yearGraduated: "", honors: "" },
    { level: "Secondary", schoolName: "", degree: "", from: "", to: "", units: "", yearGraduated: "", honors: "" },
    { level: "Vocational/Trade Course", schoolName: "", degree: "", from: "", to: "", units: "", yearGraduated: "", honors: "" },
    { level: "College", schoolName: "", degree: "", from: "", to: "", units: "", yearGraduated: "", honors: "" },
    { level: "Graduate Studies", schoolName: "", degree: "", from: "", to: "", units: "", yearGraduated: "", honors: "" },
  ],
  civilServiceEligibility: [
    { careerService: "", rating: "", dateOfExam: "", placeOfExam: "", licenseNumber: "", licenseValidity: "" },
  ],
  workExperience: [
    { company: "", position: "", from: "", to: "", monthlySalary: "", salaryGrade: "", statusOfAppointment: "", governmentService: "", duties: "" },
  ],
  voluntaryWork: [
    { organizationName: "", organizationAddress: "", positionNatureOfWork: "", from: "", to: "", hoursPerWeek: "" },
  ],
  learningDevelopment: [
    { title: "", from: "", to: "", hours: "", type: "", sponsoredBy: "" },
  ],
  otherInformation: {
    specialSkills: "",
    hobbies: "",
    recognition: "",
    membership: "",
  },
  email: "",
  mobile: "",
  telephone: "",
  contactPreference: "",
  addressLine1: "",
  addressCity: "",
  addressProvince: "",
  addressZip: "",
  hasDisability: false,
  disabilityDetails: "",
  isSoloParent: false,
  pdsQuestions: {
    q34a: { answer: false, details: "", dateFiled: "", statusOfCases: "" },
    q34b: { answer: false, details: "", dateFiled: "", statusOfCases: "" },
    q35a: { answer: false, details: "" },
    q35b: { answer: false, details: "" },
    q36: { answer: false, dateFiled: "", statusOfCases: "", details: "" },
    q37: { answer: false, details: "" },
    q38a: { answer: false, details: "" },
    q38b: { answer: false, details: "" },
    q39: { answer: false, country: "" },
    q40a: { answer: false, details: "" },
    q40b: { answer: false, idNo: "" },
    q40c: { answer: false, idNo: "" },
  },
  references: [
    { name: "", address: "", contactNo: "", email: "" },
    { name: "", address: "", contactNo: "", email: "" },
    { name: "", address: "", contactNo: "", email: "" },
  ],
  consentAgreed: false,
  governmentIdNo: "",
  governmentIdIssuedDate: "",
  photo: null,
};

function validate(values) {
  const errors = {};

  if (!values.lastName.trim()) errors.lastName = "Required";
  if (!values.firstName.trim()) errors.firstName = "Required";
  if (!values.dateOfBirth) errors.dateOfBirth = "Required";
  if (!values.sex) errors.sex = "Required";
  if (!values.civilStatus) errors.civilStatus = "Required";
  if (!values.email.trim()) errors.email = "Required";
  if (!values.mobile.trim()) errors.mobile = "Required";
  if (!values.addressLine1.trim()) errors.addressLine1 = "Required";
  if (!values.addressCity.trim()) errors.addressCity = "Required";
  if (!values.addressProvince.trim()) errors.addressProvince = "Required";

  if (values.hasDisability && !values.disabilityDetails.trim()) {
    errors.disabilityDetails = "Required";
  }

  const yesWithoutDetails = [
    values.pdsQuestions.q34a,
    values.pdsQuestions.q34b,
    values.pdsQuestions.q35a,
    values.pdsQuestions.q35b,
    values.pdsQuestions.q36,
    values.pdsQuestions.q37,
    values.pdsQuestions.q38a,
    values.pdsQuestions.q38b,
    values.pdsQuestions.q39,
    values.pdsQuestions.q40a,
  ].find((q) => Boolean(q?.answer) && !(q?.details || "").trim());
  if (yesWithoutDetails) {
    errors.pdsQuestions = "Please provide details for each YES answer.";
  }

  const incompleteReference = (values.references || []).find((r) => {
    const hasAny = Boolean((r?.name || "").trim() || (r?.address || "").trim() || (r?.contactNo || "").trim() || (r?.email || "").trim());
    if (!hasAny) return false;
    return !((r?.name || "").trim() && (r?.address || "").trim() && (r?.contactNo || "").trim());
  });
  if (incompleteReference) {
    errors.references = "Please complete name, address, and contact number for each reference you add.";
  }

  if (!values.consentAgreed) {
    errors.consentAgreed = "Required";
  }

  return errors;
}

export default function PdsApplicantForm() {
  const [values, setValues] = React.useState(initialState);
  const [errors, setErrors] = React.useState({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState(null);
  const [submitted, setSubmitted] = React.useState(false);
  const [submittedData, setSubmittedData] = React.useState(null);
  const [searchApplicationId, setSearchApplicationId] = React.useState("");
  const [isSearching, setIsSearching] = React.useState(false);
  const [searchError, setSearchError] = React.useState(null);

  function setField(name, value) {
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function onSubmit(e) {
    e.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      last_name: values.lastName,
      first_name: values.firstName,
      middle_name: values.middleName || null,
      suffix: values.suffix || null,
      birth_date: values.dateOfBirth || null,
      place_of_birth: values.placeOfBirth || null,
      sex: values.sex || null,
      civil_status: values.civilStatus || null,
      nationality: values.citizenship || null,
      height_m: values.heightM === "" ? null : Number(values.heightM),
      weight_kg: values.weightKg === "" ? null : Number(values.weightKg),
      blood_type: values.bloodType || null,
      umid_id_no: values.umidIdNo || null,
      pagibig_no: values.pagibigNo || null,
      philsys_psn: values.philsysPsn || null,
      tin_no: values.tinNo || null,
      agency_employee_no: values.agencyEmployeeNo || null,
      family_background: values.familyBackground || null,
      educational_background: values.educationalBackground || null,
      civil_service_eligibility: values.civilServiceEligibility || null,
      work_experience: values.workExperience || null,
      voluntary_work: values.voluntaryWork || null,
      learning_development: values.learningDevelopment || null,
      other_information: values.otherInformation || null,
      email: values.email || null,
      mobile_no: values.mobile || null,
      telephone_no: values.telephone || null,
      contact_preference: values.contactPreference || null,
      address_line1: values.addressLine1 || null,
      city: values.addressCity || null,
      province: values.addressProvince || null,
      postal_code: values.addressZip || null,
      has_disability: Boolean(values.hasDisability),
      disability_details: values.hasDisability ? values.disabilityDetails || null : null,
      is_solo_parent: Boolean(values.isSoloParent),
      pds_questions: {
        q34a: { 
          answer: Boolean(values.pdsQuestions.q34a.answer), 
          details: Boolean(values.pdsQuestions.q34a.answer) ? (values.pdsQuestions.q34a.details || null) : null,
          dateFiled: Boolean(values.pdsQuestions.q34a.answer) ? (values.pdsQuestions.q34a.dateFiled || null) : null,
          statusOfCases: Boolean(values.pdsQuestions.q34a.answer) ? (values.pdsQuestions.q34a.statusOfCases || null) : null
        },
        q34b: { 
          answer: Boolean(values.pdsQuestions.q34b.answer), 
          details: Boolean(values.pdsQuestions.q34b.answer) ? (values.pdsQuestions.q34b.details || null) : null,
          dateFiled: Boolean(values.pdsQuestions.q34b.answer) ? (values.pdsQuestions.q34b.dateFiled || null) : null,
          statusOfCases: Boolean(values.pdsQuestions.q34b.answer) ? (values.pdsQuestions.q34b.statusOfCases || null) : null
        },
        q35a: { answer: Boolean(values.pdsQuestions.q35a.answer), details: Boolean(values.pdsQuestions.q35a.answer) ? (values.pdsQuestions.q35a.details || null) : null },
        q35b: { answer: Boolean(values.pdsQuestions.q35b.answer), details: Boolean(values.pdsQuestions.q35b.answer) ? (values.pdsQuestions.q35b.details || null) : null },
        q36: { 
          answer: Boolean(values.pdsQuestions.q36.answer), 
          dateFiled: Boolean(values.pdsQuestions.q36.answer) ? (values.pdsQuestions.q36.dateFiled || null) : null,
          statusOfCases: Boolean(values.pdsQuestions.q36.answer) ? (values.pdsQuestions.q36.statusOfCases || null) : null,
          details: Boolean(values.pdsQuestions.q36.answer) ? (values.pdsQuestions.q36.details || null) : null
        },
        q37: { answer: Boolean(values.pdsQuestions.q37.answer), details: Boolean(values.pdsQuestions.q37.answer) ? (values.pdsQuestions.q37.details || null) : null },
        q38a: { answer: Boolean(values.pdsQuestions.q38a.answer), details: Boolean(values.pdsQuestions.q38a.answer) ? (values.pdsQuestions.q38a.details || null) : null },
        q38b: { answer: Boolean(values.pdsQuestions.q38b.answer), details: Boolean(values.pdsQuestions.q38b.answer) ? (values.pdsQuestions.q38b.details || null) : null },
        q39: { answer: Boolean(values.pdsQuestions.q39.answer), country: Boolean(values.pdsQuestions.q39.answer) ? (values.pdsQuestions.q39.country || null) : null },
        q40a: { answer: Boolean(values.pdsQuestions.q40a.answer), details: Boolean(values.pdsQuestions.q40a.answer) ? (values.pdsQuestions.q40a.details || null) : null },
        q40b: { answer: Boolean(values.pdsQuestions.q40b.answer), idNo: Boolean(values.pdsQuestions.q40b.answer) ? (values.pdsQuestions.q40b.idNo || null) : null },
        q40c: { answer: Boolean(values.pdsQuestions.q40c.answer), idNo: Boolean(values.pdsQuestions.q40c.answer) ? (values.pdsQuestions.q40c.idNo || null) : null },
      },
      references: (values.references || [])
        .filter((r) => (r?.name || "").trim() || (r?.address || "").trim() || (r?.contactNo || "").trim() || (r?.email || "").trim())
        .map((r) => ({
          name: r.name || null,
          address: r.address || null,
          contact_no: r.contactNo || null,
          email: r.email || null,
        })),
      consent_agreed: Boolean(values.consentAgreed),
      government_id_no: values.governmentIdNo || null,
      government_id_issued_date: values.governmentIdIssuedDate || null,
    };

    const submitPromise = values.photo
      ? (() => {
          const formData = new FormData();
          Object.entries(payload).forEach(([key, value]) => {
            if (value === undefined) return;
            if (value === null) {
              formData.append(key, "");
              return;
            }
            if (typeof value === "object") {
              formData.append(key, JSON.stringify(value));
              return;
            }
            formData.append(key, String(value));
          });
          formData.append("photo", values.photo);
          return submitMultipartFormData("applicants", formData);
        })()
      : submitFormData("applicants", payload);

    submitPromise
      .then((apiResponse) => {
        if (!apiResponse?.success) {
          setSubmitError(apiResponse?.message || "Submission failed");
          return;
        }

        setSubmittedData(apiResponse.data);
        setSubmitted(true);
      })
      .catch((err) => {
        setSubmitError(err?.message || "Submission failed");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }

  const applicantRecord = submittedData?.data ?? submittedData;
  const applicationId = submittedData?.application_id ?? applicantRecord?.application_id;

  function onSearch(e) {
    e.preventDefault();

    const trimmed = (searchApplicationId || "").trim();
    if (!trimmed) {
      setSearchError("Please enter your Application ID.");
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    getRequest(`applicants/${encodeURIComponent(trimmed)}`)
      .then((apiResponse) => {
        if (!apiResponse?.success) {
          setSearchError(apiResponse?.message || "Application ID not found.");
          return;
        }

        setSubmittedData(apiResponse.data);
        setSubmitted(true);
      })
      .catch((err) => {
        setSearchError(err?.message || "Application ID not found.");
      })
      .finally(() => {
        setIsSearching(false);
      });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Personal Data Sheet (Applicant)</CardTitle>
            <CardDescription>Submit your information and review the final result.</CardDescription>
          </CardHeader>
          <CardContent>
            {!submitted ? (
              <div className="mb-8 space-y-4">
                <div className="rounded-md border bg-white p-4">
                  <div className="text-sm font-semibold text-slate-800">Retrieve Submitted Application</div>
                  <div className="mt-1 text-xs text-slate-500">Enter your Application ID to view your submitted Personal Data Sheet.</div>

                  <form onSubmit={onSearch} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
                    <div className="flex-1 space-y-2">
                      <Label htmlFor="searchApplicationId">Application ID</Label>
                      <Input
                        id="searchApplicationId"
                        placeholder="CPDS-2026-000001"
                        value={searchApplicationId}
                        onChange={(e) => setSearchApplicationId(e.target.value)}
                      />
                    </div>
                    <Button type="submit" disabled={isSearching}>
                      {isSearching ? "Searching..." : "Search"}
                    </Button>
                  </form>

                  {searchError ? (
                    <div className="mt-4 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                      {searchError}
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}

            {submitted ? (
              <div className="space-y-8">
                <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4">
                  <div className="text-sm font-semibold text-emerald-900">Application Submitted Successfully</div>
                  <div className="mt-3 rounded-md border bg-white p-4">
                    <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Application ID</div>
                    <div className="mt-2 font-mono text-lg font-semibold text-slate-900">{applicationId || "—"}</div>
                    <div className="mt-2 text-xs text-slate-500">
                      Please keep your Application ID for tracking and future reference.
                    </div>
                  </div>
                </div>

                <section className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold tracking-wide text-slate-700">PERSONAL DATA (READ-ONLY)</h2>
                  </div>
                  <Separator />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" value={applicantRecord?.last_name ?? values.lastName} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" value={applicantRecord?.first_name ?? values.firstName} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="middleName">Middle Name</Label>
                      <Input id="middleName" value={applicantRecord?.middle_name ?? values.middleName} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="suffix">Suffix</Label>
                      <Input id="suffix" value={applicantRecord?.suffix ?? values.suffix} readOnly disabled />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={(applicantRecord?.birth_date ?? values.dateOfBirth) || ""}
                        readOnly
                        disabled
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="placeOfBirth">Place of Birth</Label>
                      <Input id="placeOfBirth" value={applicantRecord?.place_of_birth ?? values.placeOfBirth} readOnly disabled />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="sex">Sex</Label>
                      <Input id="sex" value={applicantRecord?.sex ?? values.sex} readOnly disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="civilStatus">Civil Status</Label>
                      <Input id="civilStatus" value={applicantRecord?.civil_status ?? values.civilStatus} readOnly disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="citizenship">Citizenship</Label>
                      <Input id="citizenship" value={applicantRecord?.nationality ?? values.citizenship} readOnly disabled />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" value={applicantRecord?.email ?? values.email} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="mobile">Mobile No.</Label>
                      <Input id="mobile" value={applicantRecord?.mobile_no ?? values.mobile} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="telephone">Telephone No. (optional)</Label>
                      <Input id="telephone" value={applicantRecord?.telephone_no ?? values.telephone} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label>Contact Preference</Label>
                      <Input value={applicantRecord?.contact_preference ?? values.contactPreference} readOnly disabled />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="addressLine1">Address (House/Street/Barangay)</Label>
                      <Input id="addressLine1" value={applicantRecord?.address_line1 ?? values.addressLine1} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="addressCity">City / Municipality</Label>
                      <Input id="addressCity" value={applicantRecord?.city ?? values.addressCity} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="addressProvince">Province</Label>
                      <Input id="addressProvince" value={applicantRecord?.province ?? values.addressProvince} readOnly disabled />
                    </div>
                    <div className="space-y-2 md:col-span-1">
                      <Label htmlFor="addressZip">ZIP Code (optional)</Label>
                      <Input id="addressZip" value={applicantRecord?.postal_code ?? values.addressZip} readOnly disabled />
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">CIVIL SERVICE ELIGIBILITY (READ-ONLY)</h2>
                  <Separator />

                  <div className="space-y-4">
                    {(values.civilServiceEligibility || []).map((row, idx) => (
                      <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>Career Service</Label>
                            <Input value={row.careerService} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Rating</Label>
                            <Input value={row.rating} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>Date of Exam</Label>
                            <Input type="date" value={row.dateOfExam} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Place of Exam</Label>
                            <Input value={row.placeOfExam} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>License Number</Label>
                            <Input value={row.licenseNumber} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>License Validity</Label>
                            <Input value={row.licenseValidity} readOnly disabled />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">WORK EXPERIENCE (READ-ONLY)</h2>
                  <Separator />

                  <div className="space-y-4">
                    {(values.workExperience || []).map((row, idx) => (
                      <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>Company</Label>
                            <Input value={row.company} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Position</Label>
                            <Input value={row.position} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>From (MM/YYYY)</Label>
                            <Input value={row.from} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>To (MM/YYYY)</Label>
                            <Input value={row.to} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                          <div className="space-y-2">
                            <Label>Monthly Salary</Label>
                            <Input value={row.monthlySalary} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Salary Grade</Label>
                            <Input value={row.salaryGrade} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Status of Appointment</Label>
                            <Input value={row.statusOfAppointment} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>Government Service (Y/N)</Label>
                            <Input value={row.governmentService} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Duties & Responsibilities</Label>
                            <Input value={row.duties} readOnly disabled />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">VOLUNTARY WORK OR INVOLVEMENT (READ-ONLY)</h2>
                  <Separator />

                  <div className="space-y-4">
                    {(values.voluntaryWork || []).map((row, idx) => (
                      <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>Organization Name</Label>
                            <Input value={row.organizationName} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Organization Address</Label>
                            <Input value={row.organizationAddress} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                          <div className="space-y-2">
                            <Label>Position/Nature of Work</Label>
                            <Input value={row.positionNatureOfWork} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>From (MM/YYYY)</Label>
                            <Input value={row.from} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>To (MM/YYYY)</Label>
                            <Input value={row.to} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                          <div className="space-y-2">
                            <Label>Hours per Week</Label>
                            <Input value={row.hoursPerWeek} readOnly disabled />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">LEARNING DEVELOPMENT (L&D) INTERVENTIONS/TRAINING PROGRAMS ATTENDED (READ-ONLY)</h2>
                  <Separator />

                  <div className="space-y-4">
                    {(values.learningDevelopment || []).map((row, idx) => (
                      <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                          <div className="space-y-2">
                            <Label>Title of Learning & Development Interventions/Training Programs</Label>
                            <Input value={row.title} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>From (MM/YYYY)</Label>
                            <Input value={row.from} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>To (MM/YYYY)</Label>
                            <Input value={row.to} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label>No. of Hours</Label>
                            <Input value={row.hours} readOnly disabled />
                          </div>
                          <div className="space-y-2">
                            <Label>Type of LD (Managerial/Supervisory/Technical/etc)</Label>
                            <Input value={row.type} readOnly disabled />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                          <div className="space-y-2">
                            <Label>Sponsored By</Label>
                            <Input value={row.sponsoredBy} readOnly disabled />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">OTHER INFORMATION (READ-ONLY)</h2>
                  <Separator />

                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                      <div className="space-y-2">
                        <Label>SPECIAL SKILLS AND HOBBIES</Label>
                        <Textarea value={values.otherInformation.specialSkills} readOnly disabled rows={3} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                      <div className="space-y-2">
                        <Label>RECOGNITION / AWARDS</Label>
                        <Textarea value={values.otherInformation.recognition} readOnly disabled rows={3} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                      <div className="space-y-2">
                        <Label>MEMBERSHIP IN ASSOCIATIONS / ORGANIZATIONS</Label>
                        <Textarea value={values.otherInformation.membership} readOnly disabled rows={3} />
                      </div>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">PDS QUESTIONS (34-40) (READ-ONLY)</h2>
                  <Separator />

                  <div className="space-y-4">
                    {/* Question 34 */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 34: Are you related by consanguinity or affinity to the appointing or recommending authority, or to the chief of bureau or office or to the person who has immediate supervision over you in the Office, Bureau or Department where you will be appointed,
                      </div>
                      <div className="space-y-4">
                        {/* Question 34a */}
                        <div className="space-y-3">
                          <div className="text-sm text-slate-700">
                            a. within the third degree?
                          </div>
                          <div className="flex gap-6">
                            <div className="flex items-center space-x-2">
                              <Input type="radio" checked={values.pdsQuestions.q34a.answer} readOnly disabled />
                              <Label>Yes</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Input type="radio" checked={!values.pdsQuestions.q34a.answer} readOnly disabled />
                              <Label>No</Label>
                            </div>
                          </div>
                          {values.pdsQuestions.q34a.answer && (
                          <div className="space-y-4">
                            {values.pdsQuestions.q34a.details && (
                              <div className="space-y-2">
                                <Label>If YES, give details:</Label>
                                <Textarea value={values.pdsQuestions.q34a.details} readOnly disabled rows={2} />
                              </div>
                            )}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                              <div className="space-y-2">
                                <Label>Date filed:</Label>
                                <Input value={values.pdsQuestions.q34a.dateFiled} readOnly disabled />
                              </div>
                              <div className="space-y-2">
                                <Label>Status of case/s:</Label>
                                <Input value={values.pdsQuestions.q34a.statusOfCases} readOnly disabled />
                              </div>
                            </div>
                          </div>
                        )}
                        </div>

                        {/* Question 34b */}
                        <div className="space-y-3">
                          <div className="text-sm text-slate-700">
                            b. within the fourth degree (for Local Government Unit - Career Employees)?
                          </div>
                          <div className="flex gap-6">
                            <div className="flex items-center space-x-2">
                              <Input type="radio" checked={values.pdsQuestions.q34b.answer} readOnly disabled />
                              <Label>Yes</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Input type="radio" checked={!values.pdsQuestions.q34b.answer} readOnly disabled />
                              <Label>No</Label>
                            </div>
                          </div>
                          {values.pdsQuestions.q34b.answer && (
                          <div className="space-y-4">
                            {values.pdsQuestions.q34b.details && (
                              <div className="space-y-2">
                                <Label>If YES, give details:</Label>
                                <Textarea value={values.pdsQuestions.q34b.details} readOnly disabled rows={2} />
                              </div>
                            )}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                              <div className="space-y-2">
                                <Label>Date filed:</Label>
                                <Input value={values.pdsQuestions.q34b.dateFiled} readOnly disabled />
                              </div>
                              <div className="space-y-2">
                                <Label>Status of case/s:</Label>
                                <Input value={values.pdsQuestions.q34b.statusOfCases} readOnly disabled />
                              </div>
                            </div>
                          </div>
                        )}
                        </div>
                      </div>
                    </div>

                    {/* Question 35a */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 35a: Have you ever been found guilty of any administrative offense?
                      </div>
                      <div className="flex gap-6">
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={values.pdsQuestions.q35a.answer} readOnly disabled />
                          <Label>Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={!values.pdsQuestions.q35a.answer} readOnly disabled />
                          <Label>No</Label>
                        </div>
                      </div>
                      {values.pdsQuestions.q35a.answer && values.pdsQuestions.q35a.details && (
                        <div className="space-y-2">
                          <Label>Details</Label>
                          <Textarea value={values.pdsQuestions.q35a.details} readOnly disabled rows={2} />
                        </div>
                      )}
                    </div>

                    {/* Question 35b */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 35b: Have you been criminally charged before any court?
                      </div>
                      <div className="flex gap-6">
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={values.pdsQuestions.q35b.answer} readOnly disabled />
                          <Label>Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={!values.pdsQuestions.q35b.answer} readOnly disabled />
                          <Label>No</Label>
                        </div>
                      </div>
                      {values.pdsQuestions.q35b.answer && values.pdsQuestions.q35b.details && (
                        <div className="space-y-2">
                          <Label>Details</Label>
                          <Textarea value={values.pdsQuestions.q35b.details} readOnly disabled rows={2} />
                        </div>
                      )}
                    </div>

                    {/* Question 36 */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 36: Have you ever been convicted of any crime or violation of any law, decree, ordinance or regulation by any court or tribunal?
                      </div>
                      <div className="flex gap-6">
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={values.pdsQuestions.q36.answer} readOnly disabled />
                          <Label>Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={!values.pdsQuestions.q36.answer} readOnly disabled />
                          <Label>No</Label>
                        </div>
                      </div>
                      {values.pdsQuestions.q36.answer && (
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="space-y-2">
                              <Label>Date Filed</Label>
                              <Input value={values.pdsQuestions.q36.dateFiled} readOnly disabled />
                            </div>
                            <div className="space-y-2">
                              <Label>Status of Case/s</Label>
                              <Input value={values.pdsQuestions.q36.statusOfCases} readOnly disabled />
                            </div>
                          </div>
                          {values.pdsQuestions.q36.details && (
                            <div className="space-y-2">
                              <Label>Details</Label>
                              <Textarea value={values.pdsQuestions.q36.details} readOnly disabled rows={2} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Question 37 */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 37: Have you ever been separated from the service in any of the following modes: resignation, retirement, dropped from the rolls, dismissal, termination, end of term, finished contract or phased out (abolition) in the public or private sector?
                      </div>
                      <div className="flex gap-6">
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={values.pdsQuestions.q37.answer} readOnly disabled />
                          <Label>Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={!values.pdsQuestions.q37.answer} readOnly disabled />
                          <Label>No</Label>
                        </div>
                      </div>
                      {values.pdsQuestions.q37.answer && values.pdsQuestions.q37.details && (
                        <div className="space-y-2">
                          <Label>Details</Label>
                          <Textarea value={values.pdsQuestions.q37.details} readOnly disabled rows={2} />
                        </div>
                      )}
                    </div>

                    {/* Question 38a */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 38a: Have you ever been a candidate in a national or local election held within the last year (except Barangay election)?
                      </div>
                      <div className="flex gap-6">
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={values.pdsQuestions.q38a.answer} readOnly disabled />
                          <Label>Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={!values.pdsQuestions.q38a.answer} readOnly disabled />
                          <Label>No</Label>
                        </div>
                      </div>
                      {values.pdsQuestions.q38a.answer && values.pdsQuestions.q38a.details && (
                        <div className="space-y-2">
                          <Label>Details</Label>
                          <Textarea value={values.pdsQuestions.q38a.details} readOnly disabled rows={2} />
                        </div>
                      )}
                    </div>

                    {/* Question 38b */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 38b: Have you resigned from the government service during the three (3)-month period before the last election to promote/actively campaign for a national or local candidate?
                      </div>
                      <div className="flex gap-6">
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={values.pdsQuestions.q38b.answer} readOnly disabled />
                          <Label>Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={!values.pdsQuestions.q38b.answer} readOnly disabled />
                          <Label>No</Label>
                        </div>
                      </div>
                      {values.pdsQuestions.q38b.answer && values.pdsQuestions.q38b.details && (
                        <div className="space-y-2">
                          <Label>Details</Label>
                          <Textarea value={values.pdsQuestions.q38b.details} readOnly disabled rows={2} />
                        </div>
                      )}
                    </div>

                    {/* Question 39 */}
                    <div className="rounded-md border bg-white p-4 space-y-3">
                      <div className="text-sm font-medium text-slate-800">
                        Question 39: Have you acquired the status of an immigrant or permanent resident of another country?
                      </div>
                      <div className="flex gap-6">
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={values.pdsQuestions.q39.answer} readOnly disabled />
                          <Label>Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Input type="radio" checked={!values.pdsQuestions.q39.answer} readOnly disabled />
                          <Label>No</Label>
                        </div>
                      </div>
                      {values.pdsQuestions.q39.answer && values.pdsQuestions.q39.country && (
                        <div className="space-y-2">
                          <Label>Country</Label>
                          <Input value={values.pdsQuestions.q39.country} readOnly disabled />
                        </div>
                      )}
                    </div>

                    {/* Question 40 */}
                    <div className="rounded-md border bg-white p-4 space-y-4">
                      <div className="text-sm font-medium text-slate-800">
                        Question 40: Pursuant to: (a) Indigenous People's Act (RA 8371); (b) Magna Carta for Disabled Persons (RA 7277, as amended); and (c) Expanded Solo Parents Welfare Act (RA 11861), please answer the following items:
                      </div>
                      
                      {/* Question 40a */}
                      <div className="space-y-3">
                        <div className="text-sm text-slate-700">
                          a. Are you a member of any indigenous group?
                        </div>
                        <div className="flex gap-6">
                          <div className="flex items-center space-x-2">
                            <Input type="radio" checked={values.pdsQuestions.q40a.answer} readOnly disabled />
                            <Label>Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Input type="radio" checked={!values.pdsQuestions.q40a.answer} readOnly disabled />
                            <Label>No</Label>
                          </div>
                        </div>
                        {values.pdsQuestions.q40a.answer && values.pdsQuestions.q40a.details && (
                          <div className="space-y-2">
                            <Label>Details</Label>
                            <Textarea value={values.pdsQuestions.q40a.details} readOnly disabled rows={2} />
                          </div>
                        )}
                      </div>

                      {/* Question 40b */}
                      <div className="space-y-3">
                        <div className="text-sm text-slate-700">
                          b. Are you a person with disability?
                        </div>
                        <div className="flex gap-6">
                          <div className="flex items-center space-x-2">
                            <Input type="radio" checked={values.pdsQuestions.q40b.answer} readOnly disabled />
                            <Label>Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Input type="radio" checked={!values.pdsQuestions.q40b.answer} readOnly disabled />
                            <Label>No</Label>
                          </div>
                        </div>
                        {values.pdsQuestions.q40b.answer && values.pdsQuestions.q40b.idNo && (
                          <div className="space-y-2">
                            <Label>ID No.</Label>
                            <Input value={values.pdsQuestions.q40b.idNo} readOnly disabled />
                          </div>
                        )}
                      </div>

                      {/* Question 40c */}
                      <div className="space-y-3">
                        <div className="text-sm text-slate-700">
                          c. Are you a solo parent?
                        </div>
                        <div className="flex gap-6">
                          <div className="flex items-center space-x-2">
                            <Input type="radio" checked={values.pdsQuestions.q40c.answer} readOnly disabled />
                            <Label>Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Input type="radio" checked={!values.pdsQuestions.q40c.answer} readOnly disabled />
                            <Label>No</Label>
                          </div>
                        </div>
                        {values.pdsQuestions.q40c.answer && values.pdsQuestions.q40c.idNo && (
                          <div className="space-y-2">
                            <Label>ID No.</Label>
                            <Input value={values.pdsQuestions.q40c.idNo} readOnly disabled />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">DECLARATIONS</h2>
                  <Separator />

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="hasDisability">Person with disability (PWD)</Label>
                      <Input id="hasDisability" value={values.hasDisability ? "Yes" : "No"} readOnly disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="isSoloParent">Solo parent</Label>
                      <Input id="isSoloParent" value={values.isSoloParent ? "Yes" : "No"} readOnly disabled />
                    </div>
                  </div>

                  {values.hasDisability ? (
                    <div className="space-y-2">
                      <Label htmlFor="disabilityDetails">Disability details</Label>
                      <Textarea id="disabilityDetails" value={values.disabilityDetails} readOnly disabled rows={3} />
                    </div>
                  ) : null}
                </section>


                <div className="flex justify-end">
                  <Button
                    type="button"
                    onClick={() => {
                      setValues(initialState);
                      setErrors({});
                      setSubmitError(null);
                      setSubmitted(false);
                      setSubmittedData(null);
                      setSearchError(null);
                    }}
                  >
                    Submit Another
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8">
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold tracking-wide text-slate-700">PERSONAL INFORMATION</h2>
                </div>
                <Separator />

                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      value={values.lastName}
                      onChange={(e) => setField("lastName", e.target.value)}
                    />
                    {errors.lastName ? <p className="text-xs text-red-600">{errors.lastName}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      value={values.firstName}
                      onChange={(e) => setField("firstName", e.target.value)}
                    />
                    {errors.firstName ? <p className="text-xs text-red-600">{errors.firstName}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="middleName">Middle Name</Label>
                    <Input
                      id="middleName"
                      value={values.middleName}
                      onChange={(e) => setField("middleName", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="suffix">Suffix</Label>
                    <Input id="suffix" value={values.suffix} onChange={(e) => setField("suffix", e.target.value)} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={values.dateOfBirth}
                      onChange={(e) => setField("dateOfBirth", e.target.value)}
                    />
                    {errors.dateOfBirth ? <p className="text-xs text-red-600">{errors.dateOfBirth}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="placeOfBirth">Place of Birth</Label>
                    <Input
                      id="placeOfBirth"
                      value={values.placeOfBirth}
                      onChange={(e) => setField("placeOfBirth", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label>Sex</Label>
                    <RadioGroup value={values.sex} onValueChange={(v) => setField("sex", v)} className="gap-3">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Male" id="sex-male" />
                        <Label htmlFor="sex-male">Male</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="Female" id="sex-female" />
                        <Label htmlFor="sex-female">Female</Label>
                      </div>
                    </RadioGroup>
                    {errors.sex ? <p className="text-xs text-red-600">{errors.sex}</p> : null}
                  </div>

                  <div className="space-y-2">
                    <Label>Civil Status</Label>
                    <Select value={values.civilStatus} onValueChange={(v) => setField("civilStatus", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Single">Single</SelectItem>
                        <SelectItem value="Married">Married</SelectItem>
                        <SelectItem value="Widowed">Widowed</SelectItem>
                        <SelectItem value="Separated">Separated</SelectItem>
                        <SelectItem value="Annulled">Annulled</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.civilStatus ? <p className="text-xs text-red-600">{errors.civilStatus}</p> : null}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="citizenship">Citizenship</Label>
                    <Input
                      id="citizenship"
                      value={values.citizenship}
                      onChange={(e) => setField("citizenship", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="heightM">Height (M)</Label>
                    <Input
                      id="heightM"
                      inputMode="decimal"
                      value={values.heightM}
                      onChange={(e) => setField("heightM", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weightKg">Weight (KG)</Label>
                    <Input
                      id="weightKg"
                      inputMode="decimal"
                      value={values.weightKg}
                      onChange={(e) => setField("weightKg", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bloodType">Blood Type</Label>
                    <Input
                      id="bloodType"
                      value={values.bloodType}
                      onChange={(e) => setField("bloodType", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  <div className="space-y-2">
                    <Label htmlFor="umidIdNo">UMID ID No.</Label>
                    <Input id="umidIdNo" value={values.umidIdNo} onChange={(e) => setField("umidIdNo", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pagibigNo">PAG-IBIG No.</Label>
                    <Input id="pagibigNo" value={values.pagibigNo} onChange={(e) => setField("pagibigNo", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="philsysPsn">PhilSys No. (PSN)</Label>
                    <Input id="philsysPsn" value={values.philsysPsn} onChange={(e) => setField("philsysPsn", e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tinNo">TIN No.</Label>
                    <Input id="tinNo" value={values.tinNo} onChange={(e) => setField("tinNo", e.target.value)} />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="agencyEmployeeNo">Agency Employee No.</Label>
                    <Input
                      id="agencyEmployeeNo"
                      value={values.agencyEmployeeNo}
                      onChange={(e) => setField("agencyEmployeeNo", e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={values.email} onChange={(e) => setField("email", e.target.value)} />
                    {errors.email ? <p className="text-xs text-red-600">{errors.email}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="mobile">Mobile No.</Label>
                    <Input id="mobile" value={values.mobile} onChange={(e) => setField("mobile", e.target.value)} />
                    {errors.mobile ? <p className="text-xs text-red-600">{errors.mobile}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="telephone">Telephone No. (optional)</Label>
                    <Input
                      id="telephone"
                      value={values.telephone}
                      onChange={(e) => setField("telephone", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label>Contact Preference</Label>
                    <Select value={values.contactPreference} onValueChange={(v) => setField("contactPreference", v)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Email">Email</SelectItem>
                        <SelectItem value="Call">Call</SelectItem>
                        <SelectItem value="Text">Text</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="addressLine1">Address (House/Street/Barangay)</Label>
                    <Input
                      id="addressLine1"
                      value={values.addressLine1}
                      onChange={(e) => setField("addressLine1", e.target.value)}
                    />
                    {errors.addressLine1 ? <p className="text-xs text-red-600">{errors.addressLine1}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="addressCity">City / Municipality</Label>
                    <Input
                      id="addressCity"
                      value={values.addressCity}
                      onChange={(e) => setField("addressCity", e.target.value)}
                    />
                    {errors.addressCity ? <p className="text-xs text-red-600">{errors.addressCity}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="addressProvince">Province</Label>
                    <Input
                      id="addressProvince"
                      value={values.addressProvince}
                      onChange={(e) => setField("addressProvince", e.target.value)}
                    />
                    {errors.addressProvince ? <p className="text-xs text-red-600">{errors.addressProvince}</p> : null}
                  </div>

                  <div className="space-y-2 md:col-span-1">
                    <Label htmlFor="addressZip">ZIP Code (optional)</Label>
                    <Input id="addressZip" value={values.addressZip} onChange={(e) => setField("addressZip", e.target.value)} />
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">FAMILY BACKGROUND</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="rounded-md border bg-white p-4 space-y-4">
                    <div className="text-sm font-medium text-slate-800">Spouse</div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                      <div className="space-y-2">
                        <Label htmlFor="spouseLastName">Last Name</Label>
                        <Input
                          id="spouseLastName"
                          value={values.familyBackground?.spouse?.lastName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, lastName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="spouseFirstName">First Name</Label>
                        <Input
                          id="spouseFirstName"
                          value={values.familyBackground?.spouse?.firstName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, firstName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="spouseMiddleName">Middle Name</Label>
                        <Input
                          id="spouseMiddleName"
                          value={values.familyBackground?.spouse?.middleName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, middleName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="spouseSuffix">Suffix</Label>
                        <Input
                          id="spouseSuffix"
                          value={values.familyBackground?.spouse?.suffix || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, suffix: e.target.value },
                            });
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="spouseOccupation">Occupation</Label>
                        <Input
                          id="spouseOccupation"
                          value={values.familyBackground?.spouse?.occupation || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, occupation: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="spouseEmployer">Employer/Business Name</Label>
                        <Input
                          id="spouseEmployer"
                          value={values.familyBackground?.spouse?.employerBusinessName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, employerBusinessName: e.target.value },
                            });
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="spouseBusinessAddress">Business Address</Label>
                        <Input
                          id="spouseBusinessAddress"
                          value={values.familyBackground?.spouse?.businessAddress || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, businessAddress: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="spouseTelephone">Telephone No.</Label>
                        <Input
                          id="spouseTelephone"
                          value={values.familyBackground?.spouse?.telephoneNo || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              spouse: { ...values.familyBackground.spouse, telephoneNo: e.target.value },
                            });
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-md border bg-white p-4 space-y-4">
                    <div className="text-sm font-medium text-slate-800">Father</div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                      <div className="space-y-2">
                        <Label htmlFor="fatherLastName">Last Name</Label>
                        <Input
                          id="fatherLastName"
                          value={values.familyBackground?.father?.lastName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              father: { ...values.familyBackground.father, lastName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fatherFirstName">First Name</Label>
                        <Input
                          id="fatherFirstName"
                          value={values.familyBackground?.father?.firstName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              father: { ...values.familyBackground.father, firstName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fatherMiddleName">Middle Name</Label>
                        <Input
                          id="fatherMiddleName"
                          value={values.familyBackground?.father?.middleName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              father: { ...values.familyBackground.father, middleName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fatherSuffix">Suffix</Label>
                        <Input
                          id="fatherSuffix"
                          value={values.familyBackground?.father?.suffix || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              father: { ...values.familyBackground.father, suffix: e.target.value },
                            });
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-md border bg-white p-4 space-y-4">
                    <div className="text-sm font-medium text-slate-800">Mother</div>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                      <div className="space-y-2">
                        <Label htmlFor="motherMaidenName">Maiden Name</Label>
                        <Input
                          id="motherMaidenName"
                          value={values.familyBackground?.mother?.maidenName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              mother: { ...values.familyBackground.mother, maidenName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="motherLastName">Last Name</Label>
                        <Input
                          id="motherLastName"
                          value={values.familyBackground?.mother?.lastName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              mother: { ...values.familyBackground.mother, lastName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="motherFirstName">First Name</Label>
                        <Input
                          id="motherFirstName"
                          value={values.familyBackground?.mother?.firstName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              mother: { ...values.familyBackground.mother, firstName: e.target.value },
                            });
                          }}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="motherMiddleName">Middle Name</Label>
                        <Input
                          id="motherMiddleName"
                          value={values.familyBackground?.mother?.middleName || ""}
                          onChange={(e) => {
                            setField("familyBackground", {
                              ...values.familyBackground,
                              mother: { ...values.familyBackground.mother, middleName: e.target.value },
                            });
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-md border bg-white p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-slate-800">Children</div>
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => {
                          const nextChildren = [...(values.familyBackground?.children || [])];
                          nextChildren.push({ fullName: "", birthDate: "" });
                          setField("familyBackground", {
                            ...values.familyBackground,
                            children: nextChildren,
                          });
                        }}
                      >
                        Add Child
                      </Button>
                    </div>

                    <div className="space-y-3">
                      {(values.familyBackground?.children || []).map((child, idx) => (
                        <div key={idx} className="grid grid-cols-1 gap-4 md:grid-cols-3">
                          <div className="space-y-2 md:col-span-2">
                            <Label htmlFor={`child-${idx}-name`}>Full Name</Label>
                            <Input
                              id={`child-${idx}-name`}
                              value={child.fullName}
                              onChange={(e) => {
                                const nextChildren = [...values.familyBackground.children];
                                nextChildren[idx] = { ...nextChildren[idx], fullName: e.target.value };
                                setField("familyBackground", {
                                  ...values.familyBackground,
                                  children: nextChildren,
                                });
                              }}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor={`child-${idx}-birth`}>Birth Date</Label>
                            <Input
                              id={`child-${idx}-birth`}
                              type="date"
                              value={child.birthDate}
                              onChange={(e) => {
                                const nextChildren = [...values.familyBackground.children];
                                nextChildren[idx] = { ...nextChildren[idx], birthDate: e.target.value };
                                setField("familyBackground", {
                                  ...values.familyBackground,
                                  children: nextChildren,
                                });
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">EDUCATIONAL BACKGROUND</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">Add your educational background. Use N/A if not applicable.</div>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        const next = [...(values.educationalBackground || [])];
                        next.push({ level: "", schoolName: "", degree: "", from: "", to: "", units: "", yearGraduated: "", honors: "" });
                        setField("educationalBackground", next);
                      }}
                    >
                      Add Row
                    </Button>
                  </div>

                  {(values.educationalBackground || []).map((row, idx) => (
                    <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                          <Label htmlFor={`edu-${idx}-level`}>Level</Label>
                          <Input
                            id={`edu-${idx}-level`}
                            value={row.level}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], level: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor={`edu-${idx}-school`}>Name of School</Label>
                          <Input
                            id={`edu-${idx}-school`}
                            value={row.schoolName}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], schoolName: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                          <Label htmlFor={`edu-${idx}-from`}>From (YYYY)</Label>
                          <Input
                            id={`edu-${idx}-from`}
                            value={row.from}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], from: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`edu-${idx}-to`}>To (YYYY)</Label>
                          <Input
                            id={`edu-${idx}-to`}
                            value={row.to}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], to: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`edu-${idx}-year`}>Year Graduated</Label>
                          <Input
                            id={`edu-${idx}-year`}
                            value={row.yearGraduated}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], yearGraduated: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor={`edu-${idx}-degree`}>Basic Education/Degree/Course</Label>
                          <Input
                            id={`edu-${idx}-degree`}
                            value={row.degree}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], degree: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`edu-${idx}-units`}>Units Earned (if not graduated)</Label>
                          <Input
                            id={`edu-${idx}-units`}
                            value={row.units}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], units: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor={`edu-${idx}-honors`}>Scholarship/Academic Honors</Label>
                          <Input
                            id={`edu-${idx}-honors`}
                            value={row.honors}
                            onChange={(e) => {
                              const next = [...values.educationalBackground];
                              next[idx] = { ...next[idx], honors: e.target.value };
                              setField("educationalBackground", next);
                            }}
                          />
                        </div>
                        <div className="flex items-end">
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={() => {
                              const next = [...values.educationalBackground];
                              next.splice(idx, 1);
                              setField("educationalBackground", next);
                            }}
                          >
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">CIVIL SERVICE ELIGIBILITY</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">Add your civil service eligibility records. Use N/A if not applicable.</div>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        const next = [...(values.civilServiceEligibility || [])];
                        next.push({ careerService: "", rating: "", dateOfExam: "", placeOfExam: "", licenseNumber: "", licenseValidity: "" });
                        setField("civilServiceEligibility", next);
                      }}
                    >
                      Add Row
                    </Button>
                  </div>

                  {(values.civilServiceEligibility || []).map((row, idx) => (
                    <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`cse-${idx}-career`}>Career Service</Label>
                          <Input
                            id={`cse-${idx}-career`}
                            value={row.careerService}
                            onChange={(e) => {
                              const next = [...values.civilServiceEligibility];
                              next[idx] = { ...next[idx], careerService: e.target.value };
                              setField("civilServiceEligibility", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`cse-${idx}-rating`}>Rating</Label>
                          <Input
                            id={`cse-${idx}-rating`}
                            value={row.rating}
                            onChange={(e) => {
                              const next = [...values.civilServiceEligibility];
                              next[idx] = { ...next[idx], rating: e.target.value };
                              setField("civilServiceEligibility", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`cse-${idx}-date`}>Date of Exam</Label>
                          <Input
                            id={`cse-${idx}-date`}
                            type="date"
                            value={row.dateOfExam}
                            onChange={(e) => {
                              const next = [...values.civilServiceEligibility];
                              next[idx] = { ...next[idx], dateOfExam: e.target.value };
                              setField("civilServiceEligibility", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`cse-${idx}-place`}>Place of Exam</Label>
                          <Input
                            id={`cse-${idx}-place`}
                            value={row.placeOfExam}
                            onChange={(e) => {
                              const next = [...values.civilServiceEligibility];
                              next[idx] = { ...next[idx], placeOfExam: e.target.value };
                              setField("civilServiceEligibility", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`cse-${idx}-license`}>License Number</Label>
                          <Input
                            id={`cse-${idx}-license`}
                            value={row.licenseNumber}
                            onChange={(e) => {
                              const next = [...values.civilServiceEligibility];
                              next[idx] = { ...next[idx], licenseNumber: e.target.value };
                              setField("civilServiceEligibility", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`cse-${idx}-validity`}>License Validity</Label>
                          <Input
                            id={`cse-${idx}-validity`}
                            value={row.licenseValidity}
                            onChange={(e) => {
                              const next = [...values.civilServiceEligibility];
                              next[idx] = { ...next[idx], licenseValidity: e.target.value };
                              setField("civilServiceEligibility", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => {
                            const next = [...values.civilServiceEligibility];
                            next.splice(idx, 1);
                            setField("civilServiceEligibility", next);
                          }}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">WORK EXPERIENCE</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">Add your work experience. Use N/A if not applicable.</div>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        const next = [...(values.workExperience || [])];
                        next.push({ company: "", position: "", from: "", to: "", monthlySalary: "", salaryGrade: "", statusOfAppointment: "", governmentService: "", duties: "" });
                        setField("workExperience", next);
                      }}
                    >
                      Add Row
                    </Button>
                  </div>

                  {(values.workExperience || []).map((row, idx) => (
                    <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-company`}>Company</Label>
                          <Input
                            id={`we-${idx}-company`}
                            value={row.company}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], company: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-position`}>Position</Label>
                          <Input
                            id={`we-${idx}-position`}
                            value={row.position}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], position: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-from`}>From (MM/YYYY)</Label>
                          <Input
                            id={`we-${idx}-from`}
                            value={row.from}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], from: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-to`}>To (MM/YYYY)</Label>
                          <Input
                            id={`we-${idx}-to`}
                            value={row.to}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], to: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-salary`}>Monthly Salary</Label>
                          <Input
                            id={`we-${idx}-salary`}
                            value={row.monthlySalary}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], monthlySalary: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-sg`}>Salary Grade</Label>
                          <Input
                            id={`we-${idx}-sg`}
                            value={row.salaryGrade}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], salaryGrade: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-status`}>Status of Appointment</Label>
                          <Input
                            id={`we-${idx}-status`}
                            value={row.statusOfAppointment}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], statusOfAppointment: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-gov`}>Government Service (Y/N)</Label>
                          <Input
                            id={`we-${idx}-gov`}
                            value={row.governmentService}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], governmentService: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`we-${idx}-duties`}>Duties & Responsibilities</Label>
                          <Input
                            id={`we-${idx}-duties`}
                            value={row.duties}
                            onChange={(e) => {
                              const next = [...values.workExperience];
                              next[idx] = { ...next[idx], duties: e.target.value };
                              setField("workExperience", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => {
                            const next = [...values.workExperience];
                            next.splice(idx, 1);
                            setField("workExperience", next);
                          }}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">VOLUNTARY WORK OR INVOLVEMENT</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">Add your voluntary work or involvement. Use N/A if not applicable.</div>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        const next = [...(values.voluntaryWork || [])];
                        next.push({ organizationName: "", organizationAddress: "", positionNatureOfWork: "", from: "", to: "", hoursPerWeek: "" });
                        setField("voluntaryWork", next);
                      }}
                    >
                      Add Row
                    </Button>
                  </div>

                  {(values.voluntaryWork || []).map((row, idx) => (
                    <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`vw-${idx}-org`}>Organization Name</Label>
                          <Input
                            id={`vw-${idx}-org`}
                            value={row.organizationName}
                            onChange={(e) => {
                              const next = [...values.voluntaryWork];
                              next[idx] = { ...next[idx], organizationName: e.target.value };
                              setField("voluntaryWork", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`vw-${idx}-addr`}>Organization Address</Label>
                          <Input
                            id={`vw-${idx}-addr`}
                            value={row.organizationAddress}
                            onChange={(e) => {
                              const next = [...values.voluntaryWork];
                              next[idx] = { ...next[idx], organizationAddress: e.target.value };
                              setField("voluntaryWork", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="space-y-2">
                          <Label htmlFor={`vw-${idx}-position`}>Position/Nature of Work</Label>
                          <Input
                            id={`vw-${idx}-position`}
                            value={row.positionNatureOfWork}
                            onChange={(e) => {
                              const next = [...values.voluntaryWork];
                              next[idx] = { ...next[idx], positionNatureOfWork: e.target.value };
                              setField("voluntaryWork", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`vw-${idx}-from`}>From (MM/YYYY)</Label>
                          <Input
                            id={`vw-${idx}-from`}
                            value={row.from}
                            onChange={(e) => {
                              const next = [...values.voluntaryWork];
                              next[idx] = { ...next[idx], from: e.target.value };
                              setField("voluntaryWork", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`vw-${idx}-to`}>To (MM/YYYY)</Label>
                          <Input
                            id={`vw-${idx}-to`}
                            value={row.to}
                            onChange={(e) => {
                              const next = [...values.voluntaryWork];
                              next[idx] = { ...next[idx], to: e.target.value };
                              setField("voluntaryWork", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                        <div className="space-y-2">
                          <Label htmlFor={`vw-${idx}-hours`}>Hours per Week</Label>
                          <Input
                            id={`vw-${idx}-hours`}
                            value={row.hoursPerWeek}
                            onChange={(e) => {
                              const next = [...values.voluntaryWork];
                              next[idx] = { ...next[idx], hoursPerWeek: e.target.value };
                              setField("voluntaryWork", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => {
                            const next = [...values.voluntaryWork];
                            next.splice(idx, 1);
                            setField("voluntaryWork", next);
                          }}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">LEARNING DEVELOPMENT (L&D) INTERVENTIONS/TRAINING PROGRAMS ATTENDED</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500">Add your learning and development interventions or training programs attended. Use N/A if not applicable.</div>
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => {
                        const next = [...(values.learningDevelopment || [])];
                        next.push({ title: "", from: "", to: "", hours: "", type: "", sponsoredBy: "" });
                        setField("learningDevelopment", next);
                      }}
                    >
                      Add Row
                    </Button>
                  </div>

                  {(values.learningDevelopment || []).map((row, idx) => (
                    <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                        <div className="space-y-2">
                          <Label htmlFor={`ld-${idx}-title`}>Title of Learning & Development Interventions/Training Programs</Label>
                          <Input
                            id={`ld-${idx}-title`}
                            value={row.title}
                            onChange={(e) => {
                              const next = [...values.learningDevelopment];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setField("learningDevelopment", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`ld-${idx}-from`}>From (MM/YYYY)</Label>
                          <Input
                            id={`ld-${idx}-from`}
                            value={row.from}
                            onChange={(e) => {
                              const next = [...values.learningDevelopment];
                              next[idx] = { ...next[idx], from: e.target.value };
                              setField("learningDevelopment", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`ld-${idx}-to`}>To (MM/YYYY)</Label>
                          <Input
                            id={`ld-${idx}-to`}
                            value={row.to}
                            onChange={(e) => {
                              const next = [...values.learningDevelopment];
                              next[idx] = { ...next[idx], to: e.target.value };
                              setField("learningDevelopment", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`ld-${idx}-hours`}>No. of Hours</Label>
                          <Input
                            id={`ld-${idx}-hours`}
                            value={row.hours}
                            onChange={(e) => {
                              const next = [...values.learningDevelopment];
                              next[idx] = { ...next[idx], hours: e.target.value };
                              setField("learningDevelopment", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`ld-${idx}-type`}>Type of LD (Managerial/Supervisory/Technical/etc)</Label>
                          <Input
                            id={`ld-${idx}-type`}
                            value={row.type}
                            onChange={(e) => {
                              const next = [...values.learningDevelopment];
                              next[idx] = { ...next[idx], type: e.target.value };
                              setField("learningDevelopment", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                        <div className="space-y-2">
                          <Label htmlFor={`ld-${idx}-sponsored`}>Sponsored By</Label>
                          <Input
                            id={`ld-${idx}-sponsored`}
                            value={row.sponsoredBy}
                            onChange={(e) => {
                              const next = [...values.learningDevelopment];
                              next[idx] = { ...next[idx], sponsoredBy: e.target.value };
                              setField("learningDevelopment", next);
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => {
                            const next = [...values.learningDevelopment];
                            next.splice(idx, 1);
                            setField("learningDevelopment", next);
                          }}
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">OTHER INFORMATION</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                    <div className="space-y-2">
                      <Label htmlFor="specialSkills">SPECIAL SKILLS AND HOBBIES</Label>
                      <Textarea
                        id="specialSkills"
                        value={values.otherInformation.specialSkills}
                        onChange={(e) => setField("otherInformation", { ...values.otherInformation, specialSkills: e.target.value })}
                        rows={3}
                        placeholder="List your special skills and hobbies"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                    <div className="space-y-2">
                      <Label htmlFor="recognition">RECOGNITION / AWARDS</Label>
                      <Textarea
                        id="recognition"
                        value={values.otherInformation.recognition}
                        onChange={(e) => setField("otherInformation", { ...values.otherInformation, recognition: e.target.value })}
                        rows={3}
                        placeholder="List any recognition or awards received"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-1">
                    <div className="space-y-2">
                      <Label htmlFor="membership">MEMBERSHIP IN ASSOCIATIONS / ORGANIZATIONS</Label>
                      <Textarea
                        id="membership"
                        value={values.otherInformation.membership}
                        onChange={(e) => setField("otherInformation", { ...values.otherInformation, membership: e.target.value })}
                        rows={3}
                        placeholder="List your memberships in associations or organizations"
                      />
                    </div>
                  </div>
                </div>
              </section>


              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">PDS QUESTIONS (34-40)</h2>
                <Separator />

                <div className="space-y-4">
                  {/* Question 34 */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 34: Are you related by consanguinity or affinity to the appointing or recommending authority, or to the chief of bureau or office or to the person who has immediate supervision over you in the Office, Bureau or Department where you will be appointed,
                    </div>
                    <div className="space-y-4">
                      {/* Question 34a */}
                      <div className="space-y-3">
                        <div className="text-sm text-slate-700">
                          a. within the third degree?
                        </div>
                        <RadioGroup
                          value={values.pdsQuestions.q34a.answer ? "yes" : "no"}
                          onValueChange={(v) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q34a: { ...values.pdsQuestions.q34a, answer: v === "yes" }
                          })}
                          className="flex gap-6"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id="q34a-yes" />
                            <Label htmlFor="q34a-yes">Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="q34a-no" />
                            <Label htmlFor="q34a-no">No</Label>
                          </div>
                        </RadioGroup>
                        {values.pdsQuestions.q34a.answer && (
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="q34a-details">If YES, give details:</Label>
                              <Textarea
                                id="q34a-details"
                                value={values.pdsQuestions.q34a.details}
                                onChange={(e) => setField("pdsQuestions", { 
                                  ...values.pdsQuestions, 
                                  q34a: { ...values.pdsQuestions.q34a, details: e.target.value }
                                })}
                                rows={2}
                                placeholder="Please provide details"
                              />
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                              <div className="space-y-2">
                                <Label htmlFor="q34a-dateFiled">Date filed:</Label>
                                <Input
                                  id="q34a-dateFiled"
                                  type="date"
                                  value={values.pdsQuestions.q34a.dateFiled}
                                  onChange={(e) => setField("pdsQuestions", { 
                                    ...values.pdsQuestions, 
                                    q34a: { ...values.pdsQuestions.q34a, dateFiled: e.target.value }
                                  })}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="q34a-status">Status of case/s:</Label>
                                <Input
                                  id="q34a-status"
                                  value={values.pdsQuestions.q34a.statusOfCases}
                                  onChange={(e) => setField("pdsQuestions", { 
                                    ...values.pdsQuestions, 
                                    q34a: { ...values.pdsQuestions.q34a, statusOfCases: e.target.value }
                                  })}
                                  placeholder="Status of cases"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Question 34b */}
                      <div className="space-y-3">
                        <div className="text-sm text-slate-700">
                          b. within the fourth degree (for Local Government Unit - Career Employees)?
                        </div>
                        <RadioGroup
                          value={values.pdsQuestions.q34b.answer ? "yes" : "no"}
                          onValueChange={(v) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q34b: { ...values.pdsQuestions.q34b, answer: v === "yes" }
                          })}
                          className="flex gap-6"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id="q34b-yes" />
                            <Label htmlFor="q34b-yes">Yes</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="q34b-no" />
                            <Label htmlFor="q34b-no">No</Label>
                          </div>
                        </RadioGroup>
                        {values.pdsQuestions.q34b.answer && (
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="q34b-details">If YES, give details:</Label>
                              <Textarea
                                id="q34b-details"
                                value={values.pdsQuestions.q34b.details}
                                onChange={(e) => setField("pdsQuestions", { 
                                  ...values.pdsQuestions, 
                                  q34b: { ...values.pdsQuestions.q34b, details: e.target.value }
                                })}
                                rows={2}
                                placeholder="Please provide details"
                              />
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                              <div className="space-y-2">
                                <Label htmlFor="q34b-dateFiled">Date filed:</Label>
                                <Input
                                  id="q34b-dateFiled"
                                  type="date"
                                  value={values.pdsQuestions.q34b.dateFiled}
                                  onChange={(e) => setField("pdsQuestions", { 
                                    ...values.pdsQuestions, 
                                    q34b: { ...values.pdsQuestions.q34b, dateFiled: e.target.value }
                                  })}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="q34b-status">Status of case/s:</Label>
                                <Input
                                  id="q34b-status"
                                  value={values.pdsQuestions.q34b.statusOfCases}
                                  onChange={(e) => setField("pdsQuestions", { 
                                    ...values.pdsQuestions, 
                                    q34b: { ...values.pdsQuestions.q34b, statusOfCases: e.target.value }
                                  })}
                                  placeholder="Status of cases"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Question 35a */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 35a: Have you ever been found guilty of any administrative offense?
                    </div>
                    <RadioGroup
                      value={values.pdsQuestions.q35a.answer ? "yes" : "no"}
                      onValueChange={(v) => setField("pdsQuestions", { 
                        ...values.pdsQuestions, 
                        q35a: { ...values.pdsQuestions.q35a, answer: v === "yes" }
                      })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="q35a-yes" />
                        <Label htmlFor="q35a-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="q35a-no" />
                        <Label htmlFor="q35a-no">No</Label>
                      </div>
                    </RadioGroup>
                    {values.pdsQuestions.q35a.answer && (
                      <div className="space-y-2">
                        <Label htmlFor="q35a-details">Details</Label>
                        <Textarea
                          id="q35a-details"
                          value={values.pdsQuestions.q35a.details}
                          onChange={(e) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q35a: { ...values.pdsQuestions.q35a, details: e.target.value }
                          })}
                          rows={2}
                          placeholder="Please provide details"
                        />
                      </div>
                    )}
                  </div>

                  {/* Question 35b */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 35b: Have you been criminally charged before any court?
                    </div>
                    <RadioGroup
                      value={values.pdsQuestions.q35b.answer ? "yes" : "no"}
                      onValueChange={(v) => setField("pdsQuestions", { 
                        ...values.pdsQuestions, 
                        q35b: { ...values.pdsQuestions.q35b, answer: v === "yes" }
                      })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="q35b-yes" />
                        <Label htmlFor="q35b-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="q35b-no" />
                        <Label htmlFor="q35b-no">No</Label>
                      </div>
                    </RadioGroup>
                    {values.pdsQuestions.q35b.answer && (
                      <div className="space-y-2">
                        <Label htmlFor="q35b-details">Details</Label>
                        <Textarea
                          id="q35b-details"
                          value={values.pdsQuestions.q35b.details}
                          onChange={(e) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q35b: { ...values.pdsQuestions.q35b, details: e.target.value }
                          })}
                          rows={2}
                          placeholder="Please provide details"
                        />
                      </div>
                    )}
                  </div>

                  {/* Question 36 */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 36: Have you ever been convicted of any crime or violation of any law, decree, ordinance or regulation by any court or tribunal?
                    </div>
                    <RadioGroup
                      value={values.pdsQuestions.q36.answer ? "yes" : "no"}
                      onValueChange={(v) => setField("pdsQuestions", { 
                        ...values.pdsQuestions, 
                        q36: { ...values.pdsQuestions.q36, answer: v === "yes" }
                      })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="q36-yes" />
                        <Label htmlFor="q36-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="q36-no" />
                        <Label htmlFor="q36-no">No</Label>
                      </div>
                    </RadioGroup>
                    {values.pdsQuestions.q36.answer && (
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="q36-dateFiled">Date Filed</Label>
                            <Input
                              id="q36-dateFiled"
                              type="date"
                              value={values.pdsQuestions.q36.dateFiled}
                              onChange={(e) => setField("pdsQuestions", { 
                                ...values.pdsQuestions, 
                                q36: { ...values.pdsQuestions.q36, dateFiled: e.target.value }
                              })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="q36-status">Status of Case/s</Label>
                            <Input
                              id="q36-status"
                              value={values.pdsQuestions.q36.statusOfCases}
                              onChange={(e) => setField("pdsQuestions", { 
                                ...values.pdsQuestions, 
                                q36: { ...values.pdsQuestions.q36, statusOfCases: e.target.value }
                              })}
                              placeholder="Status of cases"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="q36-details">Details</Label>
                          <Textarea
                            id="q36-details"
                            value={values.pdsQuestions.q36.details}
                            onChange={(e) => setField("pdsQuestions", { 
                              ...values.pdsQuestions, 
                              q36: { ...values.pdsQuestions.q36, details: e.target.value }
                            })}
                            rows={2}
                            placeholder="Please provide details"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Question 37 */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 37: Have you ever been separated from the service in any of the following modes: resignation, retirement, dropped from the rolls, dismissal, termination, end of term, finished contract or phased out (abolition) in the public or private sector?
                    </div>
                    <RadioGroup
                      value={values.pdsQuestions.q37.answer ? "yes" : "no"}
                      onValueChange={(v) => setField("pdsQuestions", { 
                        ...values.pdsQuestions, 
                        q37: { ...values.pdsQuestions.q37, answer: v === "yes" }
                      })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="q37-yes" />
                        <Label htmlFor="q37-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="q37-no" />
                        <Label htmlFor="q37-no">No</Label>
                      </div>
                    </RadioGroup>
                    {values.pdsQuestions.q37.answer && (
                      <div className="space-y-2">
                        <Label htmlFor="q37-details">Details</Label>
                        <Textarea
                          id="q37-details"
                          value={values.pdsQuestions.q37.details}
                          onChange={(e) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q37: { ...values.pdsQuestions.q37, details: e.target.value }
                          })}
                          rows={2}
                          placeholder="Please provide details"
                        />
                      </div>
                    )}
                  </div>

                  {/* Question 38a */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 38a: Have you ever been a candidate in a national or local election held within the last year (except Barangay election)?
                    </div>
                    <RadioGroup
                      value={values.pdsQuestions.q38a.answer ? "yes" : "no"}
                      onValueChange={(v) => setField("pdsQuestions", { 
                        ...values.pdsQuestions, 
                        q38a: { ...values.pdsQuestions.q38a, answer: v === "yes" }
                      })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="q38a-yes" />
                        <Label htmlFor="q38a-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="q38a-no" />
                        <Label htmlFor="q38a-no">No</Label>
                      </div>
                    </RadioGroup>
                    {values.pdsQuestions.q38a.answer && (
                      <div className="space-y-2">
                        <Label htmlFor="q38a-details">Details</Label>
                        <Textarea
                          id="q38a-details"
                          value={values.pdsQuestions.q38a.details}
                          onChange={(e) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q38a: { ...values.pdsQuestions.q38a, details: e.target.value }
                          })}
                          rows={2}
                          placeholder="Please provide details"
                        />
                      </div>
                    )}
                  </div>

                  {/* Question 38b */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 38b: Have you resigned from the government service during the three (3)-month period before the last election to promote/actively campaign for a national or local candidate?
                    </div>
                    <RadioGroup
                      value={values.pdsQuestions.q38b.answer ? "yes" : "no"}
                      onValueChange={(v) => setField("pdsQuestions", { 
                        ...values.pdsQuestions, 
                        q38b: { ...values.pdsQuestions.q38b, answer: v === "yes" }
                      })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="q38b-yes" />
                        <Label htmlFor="q38b-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="q38b-no" />
                        <Label htmlFor="q38b-no">No</Label>
                      </div>
                    </RadioGroup>
                    {values.pdsQuestions.q38b.answer && (
                      <div className="space-y-2">
                        <Label htmlFor="q38b-details">Details</Label>
                        <Textarea
                          id="q38b-details"
                          value={values.pdsQuestions.q38b.details}
                          onChange={(e) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q38b: { ...values.pdsQuestions.q38b, details: e.target.value }
                          })}
                          rows={2}
                          placeholder="Please provide details"
                        />
                      </div>
                    )}
                  </div>

                  {/* Question 39 */}
                  <div className="rounded-md border bg-white p-4 space-y-3">
                    <div className="text-sm font-medium text-slate-800">
                      Question 39: Have you acquired the status of an immigrant or permanent resident of another country?
                    </div>
                    <RadioGroup
                      value={values.pdsQuestions.q39.answer ? "yes" : "no"}
                      onValueChange={(v) => setField("pdsQuestions", { 
                        ...values.pdsQuestions, 
                        q39: { ...values.pdsQuestions.q39, answer: v === "yes" }
                      })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="q39-yes" />
                        <Label htmlFor="q39-yes">Yes</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="q39-no" />
                        <Label htmlFor="q39-no">No</Label>
                      </div>
                    </RadioGroup>
                    {values.pdsQuestions.q39.answer && (
                      <div className="space-y-2">
                        <Label htmlFor="q39-country">Country</Label>
                        <Input
                          id="q39-country"
                          value={values.pdsQuestions.q39.country}
                          onChange={(e) => setField("pdsQuestions", { 
                            ...values.pdsQuestions, 
                            q39: { ...values.pdsQuestions.q39, country: e.target.value }
                          })}
                          placeholder="Country name"
                        />
                      </div>
                    )}
                  </div>

                  {/* Question 40 */}
                  <div className="rounded-md border bg-white p-4 space-y-4">
                    <div className="text-sm font-medium text-slate-800">
                      Question 40: Pursuant to: (a) Indigenous People's Act (RA 8371); (b) Magna Carta for Disabled Persons (RA 7277, as amended); and (c) Expanded Solo Parents Welfare Act (RA 11861), please answer the following items:
                    </div>
                    
                    {/* Question 40a */}
                    <div className="space-y-3">
                      <div className="text-sm text-slate-700">
                        a. Are you a member of any indigenous group?
                      </div>
                      <RadioGroup
                        value={values.pdsQuestions.q40a.answer ? "yes" : "no"}
                        onValueChange={(v) => setField("pdsQuestions", { 
                          ...values.pdsQuestions, 
                          q40a: { ...values.pdsQuestions.q40a, answer: v === "yes" }
                        })}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="q40a-yes" />
                          <Label htmlFor="q40a-yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="q40a-no" />
                          <Label htmlFor="q40a-no">No</Label>
                        </div>
                      </RadioGroup>
                      {values.pdsQuestions.q40a.answer && (
                        <div className="space-y-2">
                          <Label htmlFor="q40a-details">Details</Label>
                          <Textarea
                            id="q40a-details"
                            value={values.pdsQuestions.q40a.details}
                            onChange={(e) => setField("pdsQuestions", { 
                              ...values.pdsQuestions, 
                              q40a: { ...values.pdsQuestions.q40a, details: e.target.value }
                            })}
                            rows={2}
                            placeholder="Please provide details"
                          />
                        </div>
                      )}
                    </div>

                    {/* Question 40b */}
                    <div className="space-y-3">
                      <div className="text-sm text-slate-700">
                        b. Are you a person with disability?
                      </div>
                      <RadioGroup
                        value={values.pdsQuestions.q40b.answer ? "yes" : "no"}
                        onValueChange={(v) => setField("pdsQuestions", { 
                          ...values.pdsQuestions, 
                          q40b: { ...values.pdsQuestions.q40b, answer: v === "yes" }
                        })}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="q40b-yes" />
                          <Label htmlFor="q40b-yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="q40b-no" />
                          <Label htmlFor="q40b-no">No</Label>
                        </div>
                      </RadioGroup>
                      {values.pdsQuestions.q40b.answer && (
                        <div className="space-y-2">
                          <Label htmlFor="q40b-idNo">ID No.</Label>
                          <Input
                            id="q40b-idNo"
                            value={values.pdsQuestions.q40b.idNo}
                            onChange={(e) => setField("pdsQuestions", { 
                              ...values.pdsQuestions, 
                              q40b: { ...values.pdsQuestions.q40b, idNo: e.target.value }
                            })}
                            placeholder="ID number"
                          />
                        </div>
                      )}
                    </div>

                    {/* Question 40c */}
                    <div className="space-y-3">
                      <div className="text-sm text-slate-700">
                        c. Are you a solo parent?
                      </div>
                      <RadioGroup
                        value={values.pdsQuestions.q40c.answer ? "yes" : "no"}
                        onValueChange={(v) => setField("pdsQuestions", { 
                          ...values.pdsQuestions, 
                          q40c: { ...values.pdsQuestions.q40c, answer: v === "yes" }
                        })}
                        className="flex gap-6"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="q40c-yes" />
                          <Label htmlFor="q40c-yes">Yes</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="q40c-no" />
                          <Label htmlFor="q40c-no">No</Label>
                        </div>
                      </RadioGroup>
                      {values.pdsQuestions.q40c.answer && (
                        <div className="space-y-2">
                          <Label htmlFor="q40c-idNo">ID No.</Label>
                          <Input
                            id="q40c-idNo"
                            value={values.pdsQuestions.q40c.idNo}
                            onChange={(e) => setField("pdsQuestions", { 
                              ...values.pdsQuestions, 
                              q40c: { ...values.pdsQuestions.q40c, idNo: e.target.value }
                            })}
                            placeholder="ID number"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">REFERENCES (41)</h2>
                <Separator />

                <div className="space-y-4">
                  {(values.references || []).map((ref, idx) => (
                    <div key={idx} className="rounded-md border bg-white p-4 space-y-4">
                      <div className="text-sm font-medium text-slate-800">Reference #{idx + 1}</div>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`ref-${idx}-name`}>Full Name</Label>
                          <Input
                            id={`ref-${idx}-name`}
                            value={ref.name}
                            onChange={(e) => {
                              const next = [...values.references];
                              next[idx] = { ...next[idx], name: e.target.value };
                              setField("references", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`ref-${idx}-contact`}>Contact No.</Label>
                          <Input
                            id={`ref-${idx}-contact`}
                            value={ref.contactNo}
                            onChange={(e) => {
                              const next = [...values.references];
                              next[idx] = { ...next[idx], contactNo: e.target.value };
                              setField("references", next);
                            }}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor={`ref-${idx}-address`}>Office / Residential Address</Label>
                          <Input
                            id={`ref-${idx}-address`}
                            value={ref.address}
                            onChange={(e) => {
                              const next = [...values.references];
                              next[idx] = { ...next[idx], address: e.target.value };
                              setField("references", next);
                            }}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`ref-${idx}-email`}>Email (optional)</Label>
                          <Input
                            id={`ref-${idx}-email`}
                            type="email"
                            value={ref.email}
                            onChange={(e) => {
                              const next = [...values.references];
                              next[idx] = { ...next[idx], email: e.target.value };
                              setField("references", next);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}

                  {errors.references ? <p className="text-xs text-red-600">{errors.references}</p> : null}
                </div>
              </section>

              <section className="space-y-4">
                <h2 className="text-sm font-semibold tracking-wide text-slate-700">CONSENT & ID (42)</h2>
                <Separator />

                <div className="space-y-4">
                  <div className="flex items-start space-x-3 rounded-md border bg-white p-4">
                    <Checkbox
                      id="consentAgreed"
                      checked={values.consentAgreed}
                      onCheckedChange={(v) => setField("consentAgreed", Boolean(v))}
                    />
                    <div className="space-y-1">
                      <Label htmlFor="consentAgreed">I agree to the consent statement.</Label>
                      <p className="text-xs text-slate-500">Required to submit.</p>
                    </div>
                  </div>
                  {errors.consentAgreed ? <p className="text-xs text-red-600">{errors.consentAgreed}</p> : null}

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="governmentIdNo">Government Issued ID No. (optional)</Label>
                      <Input
                        id="governmentIdNo"
                        value={values.governmentIdNo}
                        onChange={(e) => setField("governmentIdNo", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="governmentIdIssuedDate">Date Issued (optional)</Label>
                      <Input
                        id="governmentIdIssuedDate"
                        type="date"
                        value={values.governmentIdIssuedDate}
                        onChange={(e) => setField("governmentIdIssuedDate", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="photo">Photo (JPG/PNG, max 5MB)</Label>
                    <Input
                      id="photo"
                      type="file"
                      accept="image/png,image/jpeg"
                      onChange={(e) => setField("photo", e.target.files?.[0] || null)}
                    />
                    {values.photo ? <p className="text-xs text-slate-500">Selected: {values.photo.name}</p> : null}
                  </div>
                </div>
              </section>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-slate-500">
                  Fields marked required will be validated on submit.
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="secondary" onClick={() => {
                    setValues(initialState);
                    setErrors({});
                    setSubmitError(null);
                    setSubmitted(false);
                    setSubmittedData(null);
                    setSearchError(null);
                  }}>
                    Reset
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </Button>
                </div>
              </div>

              {submitError ? (
                <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {submitError}
                </div>
              ) : null}
            </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
