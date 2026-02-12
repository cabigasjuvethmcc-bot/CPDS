import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { getRequest } from "../services/apiService";

export default function HomeApplicationSearch() {
  const [applicationId, setApplicationId] = React.useState("");
  const [isSearching, setIsSearching] = React.useState(false);
  const [searchError, setSearchError] = React.useState(null);
  const [result, setResult] = React.useState(null);

  const applicantRecord = result?.data ?? result;
  const displayedApplicationId = result?.application_id ?? applicantRecord?.application_id;

  function onSearch(e) {
    e.preventDefault();

    const trimmed = (applicationId || "").trim();
    if (!trimmed) {
      setSearchError("Please enter your Application ID.");
      return;
    }

    setIsSearching(true);
    setSearchError(null);
    setResult(null);

    getRequest(`applicants/${encodeURIComponent(trimmed)}`)
      .then((apiResponse) => {
        if (!apiResponse?.success) {
          setSearchError(apiResponse?.message || "Application ID not found.");
          return;
        }

        setResult(apiResponse.data);
      })
      .catch((err) => {
        setSearchError(err?.message || "Application ID not found.");
      })
      .finally(() => {
        setIsSearching(false);
      });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Search by Application ID</CardTitle>
        <CardDescription>Retrieve and view your submitted Personal Data Sheet.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={onSearch} className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1 space-y-2">
            <Label htmlFor="homeApplicationId">Application ID</Label>
            <Input
              id="homeApplicationId"
              placeholder="CPDS-2026-000001"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={isSearching}>
            {isSearching ? "Searching..." : "Search"}
          </Button>
        </form>

        {searchError ? (
          <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-700">{searchError}</div>
        ) : null}

        {result ? (
          <div className="space-y-6">
            <div className="rounded-md border border-emerald-200 bg-emerald-50 p-4">
              <div className="text-sm font-semibold text-emerald-900">Application Found</div>
              <div className="mt-3 rounded-md border bg-white p-4">
                <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Application ID</div>
                <div className="mt-2 font-mono text-lg font-semibold text-slate-900">{displayedApplicationId || "—"}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-sm font-semibold tracking-wide text-slate-700">PERSONAL DATA (READ-ONLY)</div>
              <Separator />

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>First Name</Label>
                  <Input value={applicantRecord?.first_name ?? ""} readOnly disabled />
                </div>
                <div className="space-y-2">
                  <Label>Last Name</Label>
                  <Input value={applicantRecord?.last_name ?? ""} readOnly disabled />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input value={applicantRecord?.email ?? ""} readOnly disabled />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label>Mobile No.</Label>
                  <Input value={applicantRecord?.mobile_no ?? ""} readOnly disabled />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Address</Label>
                  <Input value={applicantRecord?.address_line1 ?? ""} readOnly disabled />
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
