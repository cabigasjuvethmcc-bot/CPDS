import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    withCredentials: true,
});

// Request interceptor to add auth token if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Handle 401 Unauthorized
        if (error.response?.status === 401) {
            localStorage.removeItem('auth_token');
            return Promise.reject({
                message: error.response?.data?.message || 'Unauthorized',
                status: 401,
                errors: error.response?.data?.errors || null
            });
        }
        
        // Handle 422 Validation errors
        if (error.response?.status === 422) {
            return Promise.reject({
                message: 'Validation failed',
                errors: error.response.data.errors,
                status: 422
            });
        }
        
        // Handle other errors
        return Promise.reject({
            message: error.response?.data?.message || error.message || 'An error occurred',
            status: error.response?.status || 500,
            errors: error.response?.data?.errors || null
        });
    }
);

/**
 * Submit form data to API endpoint
 * @param {string} endpoint - API endpoint (e.g., 'applicants', 'departments')
 * @param {Object} formData - Form data to submit
 * @returns {Promise} Response data
 */
export const submitFormData = async (endpoint, formData) => {
    try {
        const response = await api.post(endpoint, formData);
        
        return {
            success: true,
            data: response.data,
            message: response.data.message || 'Data submitted successfully',
            status: response.status
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
            errors: error.errors,
            status: error.status
        };
    }
};

/**
 * Submit multipart form data (for file uploads)
 * @param {string} endpoint - API endpoint
 * @param {FormData} formData - FormData object with files
 * @returns {Promise} Response data
 */
export const submitMultipartFormData = async (endpoint, formData) => {
    try {
        const response = await api.post(endpoint, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        
        return {
            success: true,
            data: response.data,
            message: response.data.message || 'Data submitted successfully',
            status: response.status
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
            errors: error.errors,
            status: error.status
        };
    }
};

/**
 * Generic POST request
 * @param {string} endpoint - API endpoint
 * @param {Object} data - Request data
 * @returns {Promise} Response data
 */
export const postRequest = async (endpoint, data) => {
    try {
        const response = await api.post(endpoint, data);
        
        return {
            success: true,
            data: response.data,
            message: response.data.message || 'Request successful',
            status: response.status
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
            errors: error.errors,
            status: error.status
        };
    }
};

/**
 * Generic GET request
 * @param {string} endpoint - API endpoint
 * @returns {Promise} Response data
 */
export const getRequest = async (endpoint) => {
    try {
        const response = await api.get(endpoint);

        return {
            success: true,
            data: response.data,
            message: response.data.message || 'Request successful',
            status: response.status
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
            errors: error.errors,
            status: error.status
        };
    }
};

export default api;
