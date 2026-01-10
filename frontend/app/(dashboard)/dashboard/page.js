"use client";

import { useAuthStore } from "@/lib/auth";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";
import AdminDashboard from "./AdminDashboard";
import ParentDashboard from "./ParentDashboard";

export default function DashboardPage() {
    const { user } = useAuthStore();
    const role = user?.role || "student";

    switch (role) {
        case "admin":
            return <AdminDashboard />;
        case "teacher":
            return <TeacherDashboard />;
        case "parent":
            return <ParentDashboard />;
        default:
            return <StudentDashboard />;
    }
}
