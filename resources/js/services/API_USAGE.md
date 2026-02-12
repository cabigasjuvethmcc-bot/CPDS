# API Service Usage Guide

This guide shows how to use the axios service for submitting form data to Laravel API endpoints.

## Files Created

1. **`services/apiService.js`** - Core axios service with interceptors and error handling
2. **`hooks/useFormSubmit.js`** - Custom React hook for form submission
3. **`components/ExampleForm.jsx`** - Example component demonstrating usage

## Basic Usage

### 1. Direct API Service Usage

```javascript
import { submitFormData } from '../services/apiService';

const handleSubmit = async (formData) => {
    const response = await submitFormData('applicants', formData);
    
    if (response.success) {
        console.log('Success:', response.data);
        // Handle success
    } else {
        console.error('Error:', response.message);
        // Handle error
    }
};
```

### 2. Using the Custom Hook (Recommended)

```javascript
import { useFormSubmit } from '../hooks/useFormSubmit';

const MyComponent = () => {
    const { submitForm, isLoading, error, success, errors } = useFormSubmit('applicants');
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        await submitForm(
            formData,
            // Success callback
            (data) => {
                console.log('Form submitted:', data);
            },
            // Error callback
            (errorResponse) => {
                console.error('Submission failed:', errorResponse);
            }
        );
    };
    
    return (
        <form onSubmit={handleSubmit}>
            {/* Form fields */}
            <button type="submit" disabled={isLoading}>
                {isLoading ? 'Submitting...' : 'Submit'}
            </button>
            {error && <div className="error">{error}</div>}
            {success && <div className="success">{success}</div>}
        </form>
    );
};
```

## Available Functions

### `submitFormData(endpoint, formData)`
- **Purpose**: Submit JSON form data
- **Parameters**:
  - `endpoint`: API endpoint (e.g., 'applicants', 'departments')
  - `formData`: Object with form data
- **Returns**: Promise with response object

### `submitMultipartFormData(endpoint, formData)`
- **Purpose**: Submit form data with files
- **Parameters**:
  - `endpoint`: API endpoint
  - `formData`: FormData object (for file uploads)
- **Returns**: Promise with response object

### `postRequest(endpoint, data)`
- **Purpose**: Generic POST request
- **Parameters**:
  - `endpoint`: API endpoint
  - `data`: Request data
- **Returns**: Promise with response object

## Error Handling

The service automatically handles:
- **401 Unauthorized**: Redirects to login and removes auth token
- **422 Validation Errors**: Returns detailed field errors
- **Network Errors**: Generic error messages
- **Server Errors**: Appropriate error messages

## Response Format

All functions return a consistent response object:

```javascript
{
    success: true/false,
    data: response_data,      // Only on success
    message: "Response message",
    status: http_status_code,
    errors: {                 // Only on validation errors
        field_name: ["Error message"]
    }
}
```

## Authentication

The service automatically includes auth tokens from localStorage:
- Token is retrieved from `localStorage.getItem('auth_token')`
- Added as `Bearer` token in Authorization header
- Automatically removed on 401 responses

## Example Endpoints

Based on your Laravel routes, available endpoints include:
- `POST /api/applicants` - Submit applicant data
- `POST /api/departments` - Create department
- `POST /api/employees` - Create employee
- `POST /api/services` - Create service

## File Upload Example

```javascript
import { submitMultipartFormData } from '../services/apiService';

const handleFileUpload = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('name', 'Document Name');
    
    const response = await submitMultipartFormData('documents', formData);
    
    if (response.success) {
        console.log('File uploaded:', response.data);
    }
};
```

## TypeScript Support

If using TypeScript, you can add types:

```typescript
interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message: string;
    status: number;
    errors?: Record<string, string[]>;
}

const response: ApiResponse<MyDataType> = await submitFormData('applicants', formData);
```
