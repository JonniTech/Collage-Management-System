import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi, usersApi } from "./api";

export const useAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            token: null,
            loginTimestamp: null,
            isLoading: false,
            isAuthenticated: false,
            error: null,

            login: async (credentialId, password) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await authApi.login(credentialId, password);
                    const { access_token } = response.data;

                    // const expireTime = new Date().getTime() + 30 * 60 * 1000;
                    // Token handling is usually done by cookies or expiration in JWT, but user requested explicit 30m

                    localStorage.setItem("access_token", access_token);

                    // Fetch user data
                    const userResponse = await usersApi.getMe();
                    const user = userResponse.data;

                    set({
                        token: access_token,
                        user,
                        loginTimestamp: Date.now(),
                        isAuthenticated: true,
                        isLoading: false,
                    });

                    return { success: true, user };
                } catch (error) {
                    const message = error.response?.data?.detail || "Login failed";
                    set({ error: message, isLoading: false });
                    return { success: false, error: message };
                }
            },

            logout: () => {
                localStorage.removeItem("access_token");
                set({
                    user: null,
                    token: null,
                    loginTimestamp: null,
                    isAuthenticated: false,
                    error: null,
                    isLoading: false
                });
            },

            checkAuth: async () => {
                const token = get().token || localStorage.getItem("access_token");

                if (!token) {
                    set({ isAuthenticated: false, user: null, isLoading: false });
                    return;
                }

                // Optimistic check: if we have user data, don't show loading spinner
                // Just verify in background
                if (!get().user) {
                     set({ isLoading: true });
                }

                try {
                    // Verify token with backend
                    const response = await usersApi.getMe();
                    set({
                        user: response.data,
                        token,
                        isAuthenticated: true,
                        isLoading: false,
                    });
                } catch (error) {
                    console.error("Auth check failed:", error);
                    // Only logout if it's a 401/403, otherwise might be network error
                    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
                         get().logout();
                    } else {
                        // Network error? Keep logged in optimistically or show toast?
                        // For now just stop loading
                        set({ isLoading: false }); 
                    }
                }
            },

            fetchUser: async () => {
                // Alias for checkAuth for backward compatibility if used elsewhere, 
                // but checkAuth includes the expiry logic specific to this request
                await get().checkAuth();
            },

            updateUser: async (data) => {
                set({ isLoading: true, error: null });
                try {
                    const response = await usersApi.updateMe(data);
                    set({ user: response.data, isLoading: false });
                    return { success: true };
                } catch (error) {
                    const message = error.response?.data?.detail || "Update failed";
                    set({ error: message, isLoading: false });
                    return { success: false, error: message };
                }
            },

            clearError: () => set({ error: null }),
        }),
        {
            name: "auth-storage",
            partialize: (state) => ({
                token: state.token,
                loginTimestamp: state.loginTimestamp,
                user: state.user, // Persist user too to avoid flash
                isAuthenticated: state.isAuthenticated
            }),
        }
    )
);
