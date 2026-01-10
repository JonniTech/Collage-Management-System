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
                const token = localStorage.getItem("access_token");
                const { loginTimestamp } = get();

                // 30 minutes in milliseconds
                const SESSION_DURATION = 30 * 60 * 1000;

                if (!token) {
                    set({ isAuthenticated: false, user: null, isLoading: false });
                    return;
                }

                // Check expiry
                if (loginTimestamp && (Date.now() - loginTimestamp > SESSION_DURATION)) {
                    // Session expired
                    get().logout();
                    return;
                }

                // Update timestamp on activity? User asked for "after each 30minutes", implying fixed session or rolling.
                // Usually "expires after 30 mins" means rolling if active, or absolute. I'll stick to absolute login session for safety unless refreshed.
                // If we want rolling, we update timestamp here. Let's do absolute for now as per "login again after 30 mins".

                try {
                    set({ isLoading: true });
                    const response = await usersApi.getMe();
                    set({
                        user: response.data,
                        token,
                        isAuthenticated: true,
                        isLoading: false,
                    });
                } catch (error) {
                    get().logout();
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
