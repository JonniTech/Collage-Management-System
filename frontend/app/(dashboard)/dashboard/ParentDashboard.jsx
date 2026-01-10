"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/auth";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";

// React Icons
import {
    FiBookOpen,
    FiTrendingUp,
    FiTrendingDown,
    FiCheckCircle,
    FiAlertCircle,
    FiCalendar,
    FiAward,
    FiBell,
    FiMessageSquare,
} from "react-icons/fi";
import {
    HiOutlineAcademicCap,
    HiOutlineUserCircle,
} from "react-icons/hi";
import {
    RiParentLine,
} from "react-icons/ri";

// Mock data - child's performance
const gradesTrend = [
    { month: "Sep", grade: 72 },
    { month: "Oct", grade: 78 },
    { month: "Nov", grade: 75 },
    { month: "Dec", grade: 82 },
    { month: "Jan", grade: 85 },
];

const attendanceData = [
    { name: "Present", value: 88, color: "#06D6A0" },
    { name: "Late", value: 7, color: "#FFD166" },
    { name: "Absent", value: 5, color: "#EF476F" },
];

const childInfo = {
    name: "Alex Johnson",
    grade: "Year 2",
    department: "Computer Science",
    credentialId: "STU2024001",
};

const coursePerformance = [
    { name: "Computer Science 101", grade: "A-", score: 88, trend: "up" },
    { name: "Mathematics II", grade: "B+", score: 82, trend: "up" },
    { name: "Physics", grade: "A", score: 91, trend: "stable" },
    { name: "English Literature", grade: "B", score: 78, trend: "down" },
];

const recentAnnouncements = [
    { id: 1, title: "Parent-Teacher Meeting Scheduled", date: "Jan 15", important: true },
    { id: 2, title: "Mid-term Exam Results Published", date: "Jan 10", important: false },
    { id: 3, title: "Sports Day Registration Open", date: "Jan 8", important: false },
];

const upcomingEvents = [
    { id: 1, title: "Parent-Teacher Meeting", date: "Jan 15, 10:00 AM" },
    { id: 2, title: "Science Fair", date: "Jan 20, 9:00 AM" },
    { id: 3, title: "Sports Day", date: "Jan 25, 8:00 AM" },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function ParentDashboard() {
    const { user } = useAuthStore();

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
        >
            {/* Welcome Header */}
            <motion.div variants={fadeInUp} className="flex items-center justify-between flex-wrap gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">
                        Welcome, <span className="gradient-text">{user?.full_name || "Parent"}!</span>
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Monitor your child's academic progress
                    </p>
                </div>
                <Badge variant="outline" className="gap-1">
                    <RiParentLine className="h-3 w-3" />
                    Parent Portal
                </Badge>
            </motion.div>

            {/* Child Info Card */}
            <motion.div variants={fadeInUp}>
                <Card className="bg-gradient-to-r from-primary/5 to-transparent border-primary/20">
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16">
                                <AvatarFallback className="bg-primary/10 text-primary text-xl">
                                    {childInfo.name.split(" ").map(n => n[0]).join("")}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <h2 className="text-xl font-bold">{childInfo.name}</h2>
                                <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <HiOutlineAcademicCap className="h-4 w-4" />
                                        {childInfo.grade}
                                    </span>
                                    <span>{childInfo.department}</span>
                                    <Badge variant="secondary">{childInfo.credentialId}</Badge>
                                </div>
                            </div>
                            <Link href="/dashboard/messages">
                                <Button variant="outline" className="gap-2">
                                    <FiMessageSquare className="h-4 w-4" />
                                    Contact Teacher
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                <FiTrendingUp className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">85%</p>
                                <p className="text-sm text-muted-foreground">Avg. Grade</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                                <FiCheckCircle className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">88%</p>
                                <p className="text-sm text-muted-foreground">Attendance</p>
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
                                <p className="text-2xl font-bold">4</p>
                                <p className="text-sm text-muted-foreground">Courses</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-4/10 text-chart-4">
                                <FiAward className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">3</p>
                                <p className="text-sm text-muted-foreground">Achievements</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Charts */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Grade Trend */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <HiOutlineAcademicCap className="h-5 w-5" />
                                    Academic Progress
                                </CardTitle>
                                <CardDescription>Grade trend over the semester</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[250px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={gradesTrend}>
                                            <defs>
                                                <linearGradient id="gradeGradientParent" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#06D6A0" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#06D6A0" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                            <XAxis dataKey="month" />
                                            <YAxis domain={[60, 100]} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--card))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="grade"
                                                stroke="#06D6A0"
                                                strokeWidth={2}
                                                fill="url(#gradeGradientParent)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Course Performance */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>Course Performance</CardTitle>
                                    <CardDescription>Grades by subject</CardDescription>
                                </div>
                                <Link href="/dashboard/grades">
                                    <Button variant="ghost" size="sm">
                                        View Details
                                    </Button>
                                </Link>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {coursePerformance.map((course, index) => (
                                        <div key={index} className="flex items-center gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm font-medium">{course.name}</span>
                                                    <div className="flex items-center gap-2">
                                                        <Badge variant="outline">{course.grade}</Badge>
                                                        {course.trend === "up" && (
                                                            <FiTrendingUp className="h-4 w-4 text-green-500" />
                                                        )}
                                                        {course.trend === "down" && (
                                                            <FiTrendingDown className="h-4 w-4 text-red-500" />
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="h-2 rounded-full bg-muted overflow-hidden">
                                                    <div
                                                        className="h-full bg-primary rounded-full"
                                                        style={{ width: `${course.score}%` }}
                                                    />
                                                </div>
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
                    {/* Attendance Overview */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FiCheckCircle className="h-5 w-5" />
                                    Attendance
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[180px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={attendanceData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={45}
                                                outerRadius={70}
                                                paddingAngle={2}
                                                dataKey="value"
                                            >
                                                {attendanceData.map((entry, index) => (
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
                                <div className="flex justify-center gap-4 mt-2">
                                    {attendanceData.map((item, index) => (
                                        <div key={index} className="flex items-center gap-1">
                                            <div
                                                className="w-2 h-2 rounded-full"
                                                style={{ backgroundColor: item.color }}
                                            />
                                            <span className="text-xs text-muted-foreground">
                                                {item.name} ({item.value}%)
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Announcements */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <FiBell className="h-5 w-5" />
                                    Announcements
                                </CardTitle>
                                <Link href="/dashboard/announcements">
                                    <Button variant="ghost" size="sm">
                                        View All
                                    </Button>
                                </Link>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {recentAnnouncements.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-start gap-2 p-2 rounded-lg hover:bg-muted/50 cursor-pointer"
                                        >
                                            {item.important && (
                                                <FiAlertCircle className="h-4 w-4 text-chart-4 mt-0.5 flex-shrink-0" />
                                            )}
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{item.title}</p>
                                                <p className="text-xs text-muted-foreground">{item.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Upcoming Events */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FiCalendar className="h-5 w-5" />
                                    Upcoming Events
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {upcomingEvents.map((event) => (
                                        <div
                                            key={event.id}
                                            className="flex items-center gap-3 p-2 rounded-lg border"
                                        >
                                            <div className="p-2 rounded-lg bg-primary/10 text-primary">
                                                <FiCalendar className="h-4 w-4" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium">{event.title}</p>
                                                <p className="text-xs text-muted-foreground">{event.date}</p>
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
