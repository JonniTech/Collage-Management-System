import axios from "axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        if (typeof window !== "undefined") {
            const token = localStorage.getItem("access_token");
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            if (typeof window !== "undefined") {
                localStorage.removeItem("access_token");
                window.location.href = "/login";
            }
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authApi = {
    login: (credentialId, password) =>
        api.post("/auth/login", new URLSearchParams({ username: credentialId, password }), {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }),
};

// Users API
export const usersApi = {
    getMe: () => api.get("/users/me"),
    updateMe: (data) => api.put("/users/me", data),
    getAll: (params) => api.get("/users", { params }),
};

// Courses API
export const coursesApi = {
    getAll: (params) => api.get("/courses", { params }),
    getById: (id) => api.get(`/courses/${id}`),
    create: (data) => api.post("/courses", data),
    update: (id, data) => api.put(`/courses/${id}`, data),
    delete: (id) => api.delete(`/courses/${id}`),
};

// Attendance API
export const attendanceApi = {
    getAll: (params) => api.get("/attendance", { params }),
    getById: (id) => api.get(`/attendance/${id}`),
    create: (data) => api.post("/attendance", data),
    update: (id, data) => api.put(`/attendance/${id}`, data),
    getMyCourseAttendance: (courseId) => api.get(`/attendance/course/${courseId}`),
};

// Grades API
export const gradesApi = {
    getAll: (params) => api.get("/grades", { params }),
    getById: (id) => api.get(`/grades/${id}`),
    create: (data) => api.post("/grades", data),
    update: (id, data) => api.put(`/grades/${id}`, data),
    getMyGrades: () => api.get("/grades/my-grades"),
};

// Schedules API
export const schedulesApi = {
    getAll: (params) => api.get("/schedules", { params }),
    getById: (id) => api.get(`/schedules/${id}`),
    create: (data) => api.post("/schedules", data),
    update: (id, data) => api.put(`/schedules/${id}`, data),
    getMySchedule: () => api.get("/schedules/my-schedule"),
};

// Announcements API
export const announcementsApi = {
    getAll: (params) => api.get("/announcements", { params }),
    getById: (id) => api.get(`/announcements/${id}`),
    create: (data) => api.post("/announcements", data),
    update: (id, data) => api.put(`/announcements/${id}`, data),
    delete: (id) => api.delete(`/announcements/${id}`),
};

// Messages API
export const messagesApi = {
    getAll: (params) => api.get("/messages", { params }),
    getConversation: (userId) => api.get(`/messages/conversation/${userId}`),
    send: (data) => api.post("/messages", data),
    markAsRead: (id) => api.put(`/messages/${id}/read`),
};

// Resources API
export const resourcesApi = {
    getAll: (params) => api.get("/resources", { params }),
    getById: (id) => api.get(`/resources/${id}`),
    create: (data) => api.post("/resources", data),
    update: (id, data) => api.put(`/resources/${id}`, data),
};

// Reports API
export const reportsApi = {
    getAttendanceReport: (params) => api.get("/reports/attendance", { params }),
    getGradeReport: (params) => api.get("/reports/grades", { params }),
    getDashboardStats: () => api.get("/reports/dashboard"),
};

export default api;
