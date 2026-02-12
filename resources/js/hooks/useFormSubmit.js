import { useState } from 'react';
import { submitFormData, submitMultipartFormData } from '../services/apiService';

/**
 * Custom hook for form submission with loading and error states
 * @param {string} endpoint - API endpoint to submit to
 * @param {boolean} isMultipart - Whether to use multipart form data (for file uploads)
 * @returns {Object} Form submission state and handlers
 */
export const useFormSubmit = (endpoint, isMultipart = false) => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [errors, setErrors] = useState({});

    const submitForm = async (formData, onSuccess = null, onError = null) => {
        setIsLoading(true);
        setError(null);
        setSuccess(null);
        setErrors({});

        try {
            const response = isMultipart 
                ? await submitMultipartFormData(endpoint, formData)
                : await submitFormData(endpoint, formData);

            if (response.success) {
                setSuccess(response.message);
                if (onSuccess) {
                    onSuccess(response.data);
                }
                return response.data;
            } else {
                setError(response.message);
                setErrors(response.errors || {});
                if (onError) {
                    onError(response);
                }
                return null;
            }
        } catch (err) {
            const errorMessage = err.message || 'An unexpected error occurred';
            setError(errorMessage);
            if (onError) {
                onError(err);
            }
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    const resetState = () => {
        setError(null);
        setSuccess(null);
        setErrors({});
    };

    return {
        submitForm,
        isLoading,
        error,
        success,
        errors,
        resetState
    };
};

export default useFormSubmit;
