"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/auth";
import api from "@/lib/api";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
    AreaChart,
    Area,
} from "recharts";

// React Icons
import {
    FiUsers,
    FiBookOpen,
    FiTrendingUp,
    FiActivity,
    FiCheckCircle,
    FiClock,
    FiBell,
    FiArrowRight,
    FiAlertCircle,
} from "react-icons/fi";
import {
    HiOutlineAcademicCap,
    HiOutlineUserGroup,
    HiOutlineOfficeBuilding,
    HiOutlineDocumentReport,
} from "react-icons/hi";

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } },
};

// Modern chart color palette
const CHART_COLORS = {
    primary: "#8B5CF6",      // Vibrant purple
    secondary: "#06B6D4",    // Cyan
    success: "#10B981",      // Emerald
    warning: "#F59E0B",      // Amber
    danger: "#EF4444",       // Red
    info: "#3B82F6",         // Blue
    accent: "#EC4899",       // Pink
};

// Pie chart gradient colors for attendance
const ATTENDANCE_COLORS = {
    present: "#10B981",
    absent: "#EF4444",
    late: "#F59E0B",
};

export default function AdminDashboard() {
    const { user, token } = useAuthStore();
    const [stats, setStats] = useState({
        students: 0,
        faculty: 0,
        active_courses: 0,
        departments: 0,
        online_users: 12, // Mock initial state
        pending_approvals: 5,
    });
    const [attendance, setAttendance] = useState([]);
    const [performance, setPerformance] = useState([]);
    const [recentUsers, setRecentUsers] = useState([]);
    const [activities, setActivities] = useState([]);
    const [systemHealth, setSystemHealth] = useState(98);
    const [loading, setLoading] = useState(true);

    const [wsStatus, setWsStatus] = useState('disconnected');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // Parallel data fetching for faster load times
                const results = await Promise.allSettled([
                    api.get("/reports/campus-overview"),
                    api.get("/reports/attendance-stats"),
                    api.get("/reports/academic-performance"),
                    api.get("/users/?limit=5")
                ]);

                const [overviewResult, attendanceResult, perfResult, usersResult] = results;

                // Handle Overview Data
                if (overviewResult.status === "fulfilled") {
                    const data = overviewResult.value.data;
                    setStats(prev => ({
                        ...prev,
                        students: data.students ?? 0,
                        faculty: data.faculty ?? 0,
                        active_courses: data.active_courses ?? 0,
                        departments: 12, // Static or fetch if available
                    }));
                } else {
                    console.error("Overview fetch failed", overviewResult.reason);
                }

                // Handle Attendance Data
                if (attendanceResult.status === "fulfilled") {
                    setAttendance(attendanceResult.value.data || []);
                } else {
                    console.error("Attendance fetch failed", attendanceResult.reason);
                }

                // Handle Academic Performance Data
                if (perfResult.status === "fulfilled") {
                    const rawData = perfResult.value.data || [];
                    const formattedPerf = rawData.slice(0, 5).map(item => ({
                        course: item.course__name ? item.course__name.substring(0, 15) + "..." : "Unknown",
                        score: Math.round(item.avg_score) || 0,
                    }));
                    setPerformance(formattedPerf);
                } else {
                    console.error("Performance fetch failed", perfResult.reason);
                }

                // Handle Recent Users Data
                if (usersResult.status === "fulfilled") {
                    setRecentUsers(usersResult.value.data || []);
                } else {
                    console.error("Users fetch failed", usersResult.reason);
                }

                setActivities([
                    { type: "user", action: "System initialization", user: "Admin", time: "Just now", icon: FiCheckCircle, color: "text-green-500" },
                ]);

            } catch (error) {
                console.error("Failed to execute dashboard fetch", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        // Polling fallback
        const interval = setInterval(fetchData, 60000); // 1 min fallback

        return () => clearInterval(interval);
    }, []);

    // WebSocket Integration
    useEffect(() => {
        if (!token) return;

        setWsStatus('connecting');

        // Ensure correct WebSocket URL
        // In dev, usually localhost:8000. In prod, standard WS.
        // Assuming backend is always on port 8000 per previous context.
        const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
        const wsHost = window.location.hostname;
        const wsUrl = `${protocol}//${wsHost}:8000/api/v1/ws/${token}`;

        console.log("Connecting to WebSocket:", wsUrl);

        let ws;
        let reconnectTimer;

        try {
            ws = new WebSocket(wsUrl);

            ws.onopen = () => {
                console.log("Dashboard WebSocket Connected");
                setWsStatus('connected');
                // Mock System Health heartbeat
                setActivities(prev => [{ type: "system", action: "Real-time connection established", user: "System", time: "Live", icon: FiActivity, color: "text-green-500" }, ...prev]);
            };

            ws.onmessage = (event) => {
                if (!event.data) return;
                try {
                    const message = JSON.parse(event.data);

                    if (message.type === "new_user") {
                        // Update Stats
                        setStats(prev => ({ ...prev, students: prev.students + 1 }));

                        // Update Activity Log
                        setActivities(prev => [{
                            type: "user",
                            action: "New Registration",
                            user: message.data.full_name,
                            time: "Just now",
                            icon: FiUsers,
                            color: "text-blue-500"
                        },
                        ...prev.slice(0, 9)
                        ]);

                        // Update Recent Users List
                        setRecentUsers(prev => [message.data, ...prev.slice(0, 4)]);
                    }

                    if (message.type === "online_count") {
                        setStats(prev => ({ ...prev, online_users: message.count }));
                    }

                } catch (e) {
                    console.error("WS Message Parse Error", e);
                }
            };

            ws.onerror = (error) => {
                // WebSocket error events don't have useful properties, so extract what we can
                const errorInfo = {
                    type: error.type || 'WebSocket Error',
                    readyState: ws?.readyState,
                    url: wsUrl,
                    timestamp: new Date().toISOString()
                };
                console.warn("WebSocket connection issue:", errorInfo);
                setWsStatus('error');
            };

            ws.onclose = (event) => {
                console.log("WebSocket Closed:", event.code, event.reason);
                if (wsStatus !== 'error') setWsStatus('disconnected');
            };

        } catch (err) {
            console.error("WebSocket Connection Failed", err);
            setWsStatus('error');
        }

        return () => {
            if (ws) ws.close();
        };
    }, [token]);

    // Simulated Real-time updates for "Health" (mocked as backend doesn't have metric stream yet)
    useEffect(() => {
        const liveInterval = setInterval(() => {
            setSystemHealth(prev => Math.min(100, Math.max(90, prev + (Math.random() > 0.5 ? 1 : -1))));
        }, 5000);
        return () => clearInterval(liveInterval);
    }, []);

    const attendanceChartData = attendance.map(item => ({
        name: item.status,
        value: item.count,
        color: ATTENDANCE_COLORS[item.status] || CHART_COLORS.info
    }));

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
        >
            {/* Welcome Header */}
            <motion.div variants={fadeInUp} className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-3">
                        Welcome back, <span className="gradient-text">{user?.full_name || "Admin"}!</span>
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Live system overview and performance metrics.
                    </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-card/50 border text-xs text-muted-foreground">
                    <div className={`w-2 h-2 rounded-full ${wsStatus === 'connected' ? 'bg-green-500 animate-pulse' : wsStatus === 'error' ? 'bg-red-500' : 'bg-yellow-500'}`} />
                    {wsStatus === 'connected' ? 'System Live' : wsStatus === 'error' ? 'Connection Error' : 'Connecting...'}
                </div>
            </motion.div>

            {/* Quick Stats Grid - Expanded to 3 Columns x 2 Rows */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

                {/* 1. Total Students */}
                <motion.div variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                    <Card className="relative overflow-hidden border-primary/20 shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
                        <CardContent className="pt-6 relative">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="p-3 rounded-xl bg-primary/10 text-primary shadow-lg shadow-primary/20"
                                    animate={{ scale: [1, 1.05, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                                >
                                    <FiUsers className="h-6 w-6" />
                                </motion.div>
                                <div>
                                    <motion.p className="text-2xl font-bold">
                                        {loading ? "..." : (stats.students || 0).toLocaleString()}
                                    </motion.p>
                                    <p className="text-sm text-muted-foreground">Total Students</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* 2. Faculty Members */}
                <motion.div variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                    <Card className="relative overflow-hidden border-chart-3/20 shadow-lg shadow-chart-3/10 hover:shadow-chart-3/20 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-chart-3/5 rounded-full blur-2xl" />
                        <CardContent className="pt-6 relative">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="p-3 rounded-xl bg-chart-3/10 text-chart-3 shadow-lg shadow-chart-3/20"
                                >
                                    <HiOutlineAcademicCap className="h-6 w-6" />
                                </motion.div>
                                <div>
                                    <motion.p className="text-2xl font-bold">
                                        {loading ? "..." : (stats.faculty || 0).toLocaleString()}
                                    </motion.p>
                                    <p className="text-sm text-muted-foreground">Faculty Members</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* 3. Active Courses */}
                <motion.div variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                    <Card className="relative overflow-hidden border-chart-4/20 shadow-lg shadow-chart-4/10 hover:shadow-chart-4/20 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-chart-4/5 rounded-full blur-2xl" />
                        <CardContent className="pt-6 relative">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="p-3 rounded-xl bg-chart-4/10 text-chart-4 shadow-lg shadow-chart-4/20"
                                >
                                    <FiBookOpen className="h-6 w-6" />
                                </motion.div>
                                <div>
                                    <motion.p className="text-2xl font-bold">
                                        {loading ? "..." : (stats.active_courses || 0).toLocaleString()}
                                    </motion.p>
                                    <p className="text-sm text-muted-foreground">Active Courses</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* 4. Departments */}
                <motion.div variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                    <Card className="relative overflow-hidden border-purple-500/20 shadow-lg shadow-purple-500/10 hover:shadow-purple-500/20 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl" />
                        <CardContent className="pt-6 relative">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="p-3 rounded-xl bg-purple-500/10 text-purple-500 shadow-lg shadow-purple-500/20"
                                >
                                    <HiOutlineOfficeBuilding className="h-6 w-6" />
                                </motion.div>
                                <div>
                                    <motion.p className="text-2xl font-bold">
                                        {stats.departments || 12}
                                    </motion.p>
                                    <p className="text-sm text-muted-foreground">Departments</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* 5. Online Users (New) */}
                <motion.div variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                    <Card className="relative overflow-hidden border-green-500/20 shadow-lg shadow-green-500/10 hover:shadow-green-500/20 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-full blur-2xl" />
                        <CardContent className="pt-6 relative">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="p-3 rounded-xl bg-green-500/10 text-green-500 shadow-lg shadow-green-500/20"
                                    animate={{ scale: [1, 1.2, 1] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    <div className="relative">
                                        <FiActivity className="h-6 w-6" />
                                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-ping" />
                                    </div>
                                </motion.div>
                                <div>
                                    <motion.p className="text-2xl font-bold text-green-600 dark:text-green-400">
                                        {stats.online_users || 0}
                                    </motion.p>
                                    <p className="text-sm text-muted-foreground">Users Online</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* 6. System Health (New) */}
                <motion.div variants={scaleIn} whileHover={{ y: -4, transition: { duration: 0.2 } }}>
                    <Card className="relative overflow-hidden border-orange-500/20 shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 transition-all duration-300">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-full blur-2xl" />
                        <CardContent className="pt-6 relative">
                            <div className="flex items-center gap-4">
                                <motion.div
                                    className="p-3 rounded-xl bg-orange-500/10 text-orange-500 shadow-lg shadow-orange-500/20"
                                >
                                    <FiCheckCircle className="h-6 w-6" />
                                </motion.div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <p className="text-2xl font-bold">{systemHealth}%</p>
                                    </div>
                                    <div className="w-full bg-orange-100 dark:bg-orange-900/30 rounded-full h-1.5">
                                        <motion.div
                                            className="bg-orange-500 h-1.5 rounded-full"
                                            initial={{ width: "0%" }}
                                            animate={{ width: `${systemHealth}%` }}
                                            transition={{ duration: 1 }}
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-1">System Health</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

            </motion.div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Charts */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Academic Performance Chart */}
                    <motion.div variants={fadeInUp} whileHover={{ y: -2 }}>
                        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-violet-500/10">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">
                                            <div className="p-2 rounded-lg bg-gradient-to-br from-violet-500/20 to-purple-500/20">
                                                <HiOutlineAcademicCap className="h-5 w-5 text-violet-500" />
                                            </div>
                                            Academic Performance
                                        </CardTitle>
                                        <CardDescription className="mt-1">Average scores by course</CardDescription>
                                    </div>
                                    <Badge variant="outline" className="bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/30">
                                        {performance.length} Courses
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[280px] w-full">
                                    {performance && performance.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={performance} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                                                <defs>
                                                    <linearGradient id="colorScorePrimary" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity={1} />
                                                        <stop offset="50%" stopColor="#A78BFA" stopOpacity={0.9} />
                                                        <stop offset="100%" stopColor="#C4B5FD" stopOpacity={0.6} />
                                                    </linearGradient>
                                                    <linearGradient id="colorScoreSecondary" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="#06B6D4" stopOpacity={1} />
                                                        <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.6} />
                                                    </linearGradient>
                                                    <filter id="shadow" height="200%">
                                                        <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#8B5CF6" floodOpacity="0.3" />
                                                    </filter>
                                                </defs>
                                                <CartesianGrid
                                                    strokeDasharray="3 3"
                                                    stroke="hsl(var(--muted-foreground)/0.1)"
                                                    vertical={false}
                                                />
                                                <XAxis
                                                    dataKey="course"
                                                    tick={{ fontSize: 11, fill: "#9CA3AF" }}
                                                    axisLine={false}
                                                    tickLine={false}
                                                    interval={0}
                                                    dy={10}
                                                />
                                                <YAxis
                                                    domain={[0, 100]}
                                                    tick={{ fontSize: 12, fill: "#9CA3AF" }}
                                                    axisLine={false}
                                                    tickLine={false}
                                                    tickFormatter={(value) => `${value}%`}
                                                />
                                                <Tooltip
                                                    cursor={{ fill: 'rgba(139, 92, 246, 0.1)', radius: 8 }}
                                                    contentStyle={{
                                                        backgroundColor: "hsl(var(--card))",
                                                        border: "1px solid hsl(var(--border))",
                                                        borderRadius: "12px",
                                                        boxShadow: "0 10px 40px rgba(139, 92, 246, 0.2)",
                                                        padding: "12px 16px",
                                                        color: "hsl(var(--foreground))",
                                                    }}
                                                    labelStyle={{
                                                        fontWeight: "600",
                                                        marginBottom: "4px",
                                                        color: "hsl(var(--foreground))",
                                                    }}
                                                    itemStyle={{
                                                        color: "hsl(var(--foreground))",
                                                    }}
                                                    formatter={(value) => [`${value}%`, "Score"]}
                                                />
                                                <Bar
                                                    dataKey="score"
                                                    fill="url(#colorScorePrimary)"
                                                    radius={[10, 10, 4, 4]}
                                                    animationDuration={1500}
                                                    animationEasing="ease-out"
                                                    barSize={40}
                                                    filter="url(#shadow)"
                                                />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="flex flex-col h-full items-center justify-center text-muted-foreground bg-gradient-to-br from-muted/5 to-muted/10 rounded-xl border border-dashed border-muted/50">
                                            <div className="p-4 rounded-full bg-muted/20 mb-3">
                                                <FiAlertCircle className="h-8 w-8 opacity-50" />
                                            </div>
                                            <p className="text-sm font-medium">{loading ? "Loading metrics..." : "No academic data available"}</p>
                                            <p className="text-xs text-muted-foreground/70 mt-1">Data will appear when courses are assigned</p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Recent Users */}
                    <motion.div variants={fadeInUp} whileHover={{ y: -2 }}>
                        <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <FiUsers className="h-5 w-5 text-primary" />
                                        Recent Registrations
                                    </CardTitle>
                                    <CardDescription>Live stream of new accounts</CardDescription>
                                </div>
                                <Link href="/dashboard/users">
                                    <Button variant="ghost" size="sm" className="hover:bg-primary/10">
                                        View All <FiArrowRight className="ml-1 h-4 w-4" />
                                    </Button>
                                </Link>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {recentUsers && recentUsers.length > 0 ? (
                                        recentUsers.map((user, idx) => (
                                            <motion.div
                                                key={user.id || idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                whileHover={{ x: 4, transition: { duration: 0.2 } }}
                                                className="flex items-center gap-4 p-3 rounded-xl hover:bg-primary/5 transition-all duration-200 border border-transparent hover:border-primary/20"
                                            >
                                                <Avatar className="h-10 w-10 border-2 border-primary/20">
                                                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                                                        {user.full_name?.split(" ").map(n => n[0]).join("").substring(0, 2) || "??"}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium">{user.full_name || "Unknown"}</p>
                                                    <p className="text-xs text-muted-foreground">{user.email}</p>
                                                </div>
                                                <Badge variant="outline" className="font-semibold">{user.role?.toUpperCase()}</Badge>
                                            </motion.div>
                                        ))
                                    ) : (
                                        <div className="flex flex-col items-center justify-center py-8 text-muted-foreground bg-muted/10 rounded-xl border border-dashed border-muted">
                                            <p className="text-sm">No recent users found</p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Attendance Overview */}
                    <motion.div variants={fadeInUp} whileHover={{ y: -2 }}>
                        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-emerald-500/10">
                            <CardHeader className="pb-2">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="flex items-center gap-2">
                                            <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20">
                                                <motion.div
                                                    animate={{ scale: [1, 1.15, 1] }}
                                                    transition={{ duration: 2, repeat: Infinity }}
                                                >
                                                    <FiCheckCircle className="h-5 w-5 text-emerald-500" />
                                                </motion.div>
                                            </div>
                                            Attendance
                                        </CardTitle>
                                        <CardDescription className="mt-1">Today's overview</CardDescription>
                                    </div>
                                    {attendanceChartData.length > 0 && (
                                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                                            Live
                                        </Badge>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[220px] w-full">
                                    {attendanceChartData && attendanceChartData.length > 0 ? (
                                        <div className="flex flex-col h-full">
                                            <ResponsiveContainer width="100%" height="75%">
                                                <PieChart>
                                                    <defs>
                                                        <filter id="pieShadow" height="200%">
                                                            <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.2" />
                                                        </filter>
                                                    </defs>
                                                    <Pie
                                                        data={attendanceChartData}
                                                        cx="50%"
                                                        cy="50%"
                                                        innerRadius={45}
                                                        outerRadius={70}
                                                        paddingAngle={4}
                                                        dataKey="value"
                                                        animationBegin={200}
                                                        animationDuration={1500}
                                                        animationEasing="ease-out"
                                                        cornerRadius={6}
                                                    >
                                                        {attendanceChartData.map((entry, index) => (
                                                            <Cell
                                                                key={`cell-${index}`}
                                                                fill={entry.color}
                                                                stroke="hsl(var(--card))"
                                                                strokeWidth={3}
                                                                style={{ filter: "url(#pieShadow)" }}
                                                            />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip
                                                        contentStyle={{
                                                            backgroundColor: "hsl(var(--card))",
                                                            border: "1px solid hsl(var(--border))",
                                                            borderRadius: "12px",
                                                            boxShadow: "0 10px 40px rgba(16, 185, 129, 0.2)",
                                                            padding: "10px 14px",
                                                            color: "hsl(var(--foreground))",
                                                        }}
                                                        labelStyle={{
                                                            color: "hsl(var(--foreground))",
                                                        }}
                                                        itemStyle={{
                                                            color: "hsl(var(--foreground))",
                                                        }}
                                                        formatter={(value, name) => [
                                                            `${value}`,
                                                            name.charAt(0).toUpperCase() + name.slice(1)
                                                        ]}
                                                    />
                                                </PieChart>
                                            </ResponsiveContainer>
                                            <div className="flex justify-center gap-6 mt-2">
                                                {attendanceChartData.map((item, index) => (
                                                    <motion.div
                                                        key={index}
                                                        className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted/30 hover:bg-muted/50 transition-colors"
                                                        whileHover={{ scale: 1.05 }}
                                                    >
                                                        <div
                                                            className="w-2.5 h-2.5 rounded-full shadow-lg"
                                                            style={{
                                                                backgroundColor: item.color,
                                                                boxShadow: `0 0 8px ${item.color}50`
                                                            }}
                                                        />
                                                        <span className="text-xs font-medium capitalize">{item.name}</span>
                                                        <span className="text-xs text-muted-foreground">({item.value})</span>
                                                    </motion.div>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col h-full items-center justify-center text-muted-foreground bg-gradient-to-br from-muted/5 to-muted/10 rounded-xl border border-dashed border-muted/50">
                                            <div className="p-3 rounded-full bg-muted/20 mb-2">
                                                <FiCheckCircle className="h-6 w-6 opacity-50" />
                                            </div>
                                            <p className="text-sm font-medium">{loading ? "Loading..." : "No attendance data"}</p>
                                            <p className="text-xs text-muted-foreground/70 mt-1">Data will appear when recorded</p>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Activity Feed */}
                    <motion.div variants={fadeInUp} whileHover={{ y: -2 }}>
                        <Card className="shadow-lg hover:shadow-xl transition-all duration-300 h-[380px] flex flex-col">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                                    >
                                        <FiActivity className="h-5 w-5 text-primary" />
                                    </motion.div>
                                    Live Activity
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                                <div className="space-y-4">
                                    {activities.map((activity, idx) => (
                                        <motion.div
                                            key={idx}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.1 }}
                                            className="flex items-start gap-3 pb-3 border-b last:border-0"
                                        >
                                            <div className={`mt-1 p-1.5 rounded-full bg-muted/50 ${activity.color}`}>
                                                <activity.icon className="h-3 w-3" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium leading-none">{activity.action}</p>
                                                <p className="text-xs text-muted-foreground mt-1 truncate">{activity.user}</p>
                                            </div>
                                            <span className="text-[10px] text-muted-foreground whitespace-nowrap">{activity.time}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </motion.div>
    );
}
