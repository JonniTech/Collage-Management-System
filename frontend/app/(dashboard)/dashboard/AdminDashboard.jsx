"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/auth";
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
    LineChart,
    Line,
} from "recharts";

// React Icons
import {
    FiUsers,
    FiBookOpen,
    FiTrendingUp,
    FiArrowRight,
    FiSettings,
    FiActivity,
    FiServer,
    FiDatabase,
    FiShield,
} from "react-icons/fi";
import {
    HiOutlineAcademicCap,
    HiOutlineUserGroup,
    HiOutlineOfficeBuilding,
    HiOutlineDocumentReport,
} from "react-icons/hi";
import {
    RiAdminLine,
    RiUserAddLine,
    RiCalendarEventLine,
} from "react-icons/ri";

// Mock data
const userDistribution = [
    { name: "Students", value: 4500, color: "#06D6A0" },
    { name: "Teachers", value: 180, color: "#118AB2" },
    { name: "Parents", value: 2200, color: "#FFD166" },
    { name: "Admins", value: 20, color: "#EF476F" },
];

const enrollmentTrend = [
    { month: "Sep", count: 4200 },
    { month: "Oct", count: 4350 },
    { month: "Nov", count: 4400 },
    { month: "Dec", count: 4480 },
    { month: "Jan", count: 4500 },
];

const departmentStats = [
    { name: "Computer Science", students: 850, courses: 15 },
    { name: "Engineering", students: 720, courses: 12 },
    { name: "Business", students: 680, courses: 10 },
    { name: "Medicine", students: 520, courses: 18 },
    { name: "Arts", students: 430, courses: 8 },
];

const recentActivities = [
    { id: 1, action: "New user registered", user: "John Doe", time: "2 min ago", type: "user" },
    { id: 2, action: "Course updated", user: "Prof. Smith", time: "15 min ago", type: "course" },
    { id: 3, action: "Announcement posted", user: "Admin", time: "1 hour ago", type: "announcement" },
    { id: 4, action: "Department created", user: "System", time: "3 hours ago", type: "system" },
];

const systemStatus = [
    { name: "API Server", status: "operational", uptime: "99.9%" },
    { name: "Database", status: "operational", uptime: "99.8%" },
    { name: "Storage", status: "operational", uptime: "100%" },
    { name: "Auth Service", status: "operational", uptime: "99.9%" },
];

const quickActions = [
    { label: "Add New User", icon: RiUserAddLine, href: "/dashboard/users/new" },
    { label: "Create Course", icon: FiBookOpen, href: "/dashboard/courses/new" },
    { label: "Post Announcement", icon: HiOutlineDocumentReport, href: "/dashboard/announcements/new" },
    { label: "Schedule Event", icon: RiCalendarEventLine, href: "/dashboard/schedule/new" },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function AdminDashboard() {
    const { user } = useAuthStore();

    const totalUsers = userDistribution.reduce((acc, item) => acc + item.value, 0);

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
        >
            {/* Welcome Header */}
            <motion.div variants={fadeInUp} className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">
                        Admin Dashboard
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        System overview and management controls
                    </p>
                </div>
                <Badge variant="outline" className="gap-1">
                    <RiAdminLine className="h-3 w-3" />
                    Administrator
                </Badge>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                <FiUsers className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{totalUsers.toLocaleString()}</p>
                                <p className="text-sm text-muted-foreground">Total Users</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-3/10 text-chart-3">
                                <FiBookOpen className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">63</p>
                                <p className="text-sm text-muted-foreground">Active Courses</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-4/10 text-chart-4">
                                <HiOutlineOfficeBuilding className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">12</p>
                                <p className="text-sm text-muted-foreground">Departments</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                                <FiActivity className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">99.9%</p>
                                <p className="text-sm text-muted-foreground">System Uptime</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Quick Actions */}
            <motion.div variants={fadeInUp}>
                <Card>
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {quickActions.map((action, index) => {
                                const Icon = action.icon;
                                return (
                                    <Link key={index} href={action.href}>
                                        <Button
                                            variant="outline"
                                            className="w-full h-auto py-4 flex-col gap-2 hover:bg-primary/10 hover:border-primary/50"
                                        >
                                            <Icon className="h-5 w-5" />
                                            <span className="text-xs">{action.label}</span>
                                        </Button>
                                    </Link>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Charts */}
                <div className="lg:col-span-2 space-y-6">
                    {/* User Distribution */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <HiOutlineUserGroup className="h-5 w-5" />
                                    User Distribution
                                </CardTitle>
                                <CardDescription>Breakdown of users by role</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center gap-8">
                                    <div className="h-[200px] w-[200px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={userDistribution}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={50}
                                                    outerRadius={80}
                                                    paddingAngle={2}
                                                    dataKey="value"
                                                >
                                                    {userDistribution.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip
                                                    contentStyle={{
                                                        backgroundColor: "hsl(var(--card))",
                                                        border: "1px solid hsl(var(--border))",
                                                        borderRadius: "8px",
                                                    }}
                                                />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                    <div className="flex-1 space-y-3">
                                        {userDistribution.map((item, index) => (
                                            <div key={index} className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <div
                                                        className="w-3 h-3 rounded-full"
                                                        style={{ backgroundColor: item.color }}
                                                    />
                                                    <span className="text-sm">{item.name}</span>
                                                </div>
                                                <span className="font-medium">{item.value.toLocaleString()}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Enrollment Trend */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FiTrendingUp className="h-5 w-5" />
                                    Enrollment Trend
                                </CardTitle>
                                <CardDescription>Student enrollment over time</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[200px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={enrollmentTrend}>
                                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                            <XAxis dataKey="month" />
                                            <YAxis domain={[4000, 4600]} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--card))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="count"
                                                stroke="#06D6A0"
                                                strokeWidth={2}
                                                dot={{ fill: "#06D6A0" }}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Department Stats */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <HiOutlineOfficeBuilding className="h-5 w-5" />
                                        Departments
                                    </CardTitle>
                                    <CardDescription>Student distribution by department</CardDescription>
                                </div>
                                <Link href="/dashboard/departments">
                                    <Button variant="ghost" size="sm">
                                        Manage <FiArrowRight className="ml-1 h-4 w-4" />
                                    </Button>
                                </Link>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {departmentStats.map((dept, index) => (
                                        <div key={index} className="space-y-2">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="font-medium">{dept.name}</span>
                                                <span className="text-muted-foreground">
                                                    {dept.students} students, {dept.courses} courses
                                                </span>
                                            </div>
                                            <div className="h-2 rounded-full bg-muted overflow-hidden">
                                                <div
                                                    className="h-full bg-primary rounded-full"
                                                    style={{ width: `${(dept.students / 850) * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* System Status */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FiServer className="h-5 w-5" />
                                    System Status
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {systemStatus.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-center justify-between p-2 rounded-lg bg-muted/50"
                                        >
                                            <div className="flex items-center gap-2">
                                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                <span className="text-sm font-medium">{item.name}</span>
                                            </div>
                                            <Badge variant="secondary" className="text-xs">
                                                {item.uptime}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Recent Activity */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <FiActivity className="h-5 w-5" />
                                    Recent Activity
                                </CardTitle>
                                <Button variant="ghost" size="sm">
                                    View All
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {recentActivities.map((activity) => (
                                        <div key={activity.id} className="flex items-start gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                                {activity.type === "user" && <FiUsers className="h-4 w-4 text-primary" />}
                                                {activity.type === "course" && <FiBookOpen className="h-4 w-4 text-chart-3" />}
                                                {activity.type === "announcement" && <HiOutlineDocumentReport className="h-4 w-4 text-chart-4" />}
                                                {activity.type === "system" && <FiSettings className="h-4 w-4 text-muted-foreground" />}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium">{activity.action}</p>
                                                <p className="text-xs text-muted-foreground">
                                                    {activity.user} • {activity.time}
                                                </p>
                                            </div>
                                        </div>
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
