const API_BASE_URL = 'http://localhost:5039/api';

// Функція для отримання токена із localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Функція для виконання запитів з авторизацією
const fetchWithAuth = async (url, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
      const error = await response.json().catch(() => ({ message: 'Помилка сервера' }));
      throw new Error(error.message || 'Помилка запиту');
    }

    // Перевіряємо, чи є контент у відповіді (204 No Content не має тіла)
    const contentType = response.headers.get('content-type');
    if (response.status === 204 || !contentType || !contentType.includes('application/json')) {
      return null;
    }

    // Перевіряємо, чи є дані для парсингу
    const text = await response.text();
    if (!text) {
      return null;
    }

    return JSON.parse(text);
  } catch (error) {
    throw error;
  }
};

// Auth API
export const authAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/Auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Помилка реєстрації' }));
      throw new Error(error.message || 'Помилка реєстрації');
    }
    return await response.json();
  },

  login: async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/Auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Невірні облікові дані' }));
      throw new Error(error.message || 'Невірні облікові дані');
    }
    const data = await response.json();
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    return data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
};

// ToDoList API
export const todoListAPI = {
  getAll: async () => {
    return await fetchWithAuth('/ToDoList');
  },

  getById: async (id) => {
    return await fetchWithAuth(`/ToDoList/${id}`);
  },

  create: async (data) => {
    return await fetchWithAuth('/ToDoList', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update: async (id, data) => {
    return await fetchWithAuth(`/ToDoList/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id) => {
    return await fetchWithAuth(`/ToDoList/${id}`, {
      method: 'DELETE',
    });
  },
};

// ToDo API
export const todoAPI = {
  getAll: async (toDoListId = null) => {
    const url = toDoListId ? `/ToDo?toDoListId=${toDoListId}` : '/ToDo';
    return await fetchWithAuth(url);
  },

  getById: async (id) => {
    return await fetchWithAuth(`/ToDo/${id}`);
  },

  create: async (data) => {
    return await fetchWithAuth('/ToDo', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update: async (id, data) => {
    return await fetchWithAuth(`/ToDo/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  updateStatus: async (id, isCompleted) => {
    return await fetchWithAuth(`/ToDo/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ isCompleted }),
    });
  },

  delete: async (id) => {
    return await fetchWithAuth(`/ToDo/${id}`, {
      method: 'DELETE',
    });
  },
};

