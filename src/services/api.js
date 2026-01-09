// API configuration
const API_BASE_URL = '/api'; // Replace with your actual API URL

// Helper to get auth token
const getAuthHeaders = () => {
  const token = localStorage.getItem('oms_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Generic API call handler
async function apiCall(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...options.headers,
      },
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'An error occurred' }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API call failed: ${endpoint}`, error);
    throw error;
  }
}

// Auth API
export const authApi = {
  login: (email, password) => 
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  
  logout: () => apiCall('/auth/logout', { method: 'POST' }),
  
  resetPassword: (userId, newPassword) =>
    apiCall(`/auth/reset-password/${userId}`, {
      method: 'POST',
      body: JSON.stringify({ newPassword }),
    }),
};

// Employees API
export const employeesApi = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return apiCall(`/employees${queryString ? `?${queryString}` : ''}`);
  },
  
  getById: (id) => apiCall(`/employees/${id}`),
  
  create: (data) =>
    apiCall('/employees', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  update: (id, data) =>
    apiCall(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  delete: (id) =>
    apiCall(`/employees/${id}`, {
      method: 'DELETE',
    }),
  
  uploadAvatar: async (id, file) => {
    const formData = new FormData();
    formData.append('avatar', file);
    
    const token = localStorage.getItem('oms_token');
    const response = await fetch(`${API_BASE_URL}/employees/${id}/avatar`, {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload avatar');
    }
    
    return response.json();
  },
};

// Departments API
export const departmentsApi = {
  getAll: () => apiCall('/departments'),
};

// Designations API
export const designationsApi = {
  getAll: () => apiCall('/designations'),
};
