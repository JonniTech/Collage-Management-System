"use client";

import { motion } from "framer-motion";
import {
    BookOpen,
    Calendar,
    Clock,
    TrendingUp,
    Award,
    CheckCircle2,
    Bell,
    ArrowRight,
} from "lucide-react";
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

// Mock data for charts
const gradesData = [
    { month: "Sep", grade: 75 },
    { month: "Oct", grade: 82 },
    { month: "Nov", grade: 78 },
    { month: "Dec", grade: 85 },
    { month: "Jan", grade: 88 },
];

const attendanceData = [
    { name: "Present", value: 85, color: "#06D6A0" },
    { name: "Late", value: 8, color: "#FFD166" },
    { name: "Absent", value: 7, color: "#EF476F" },
];

// Mock enrolled courses
const enrolledCourses = [
    { id: 1, name: "Computer Science 101", code: "CS101", teacher: "Dr. Smith", progress: 75 },
    { id: 2, name: "Mathematics II", code: "MTH201", teacher: "Prof. Johnson", progress: 60 },
    { id: 3, name: "Physics", code: "PHY101", teacher: "Dr. Williams", progress: 85 },
    { id: 4, name: "English Literature", code: "ENG102", teacher: "Prof. Davis", progress: 45 },
];

// Mock today's schedule
const todaySchedule = [
    { time: "08:00", course: "Computer Science 101", room: "Room 301", status: "completed" },
    { time: "10:00", course: "Mathematics II", room: "Room 205", status: "current" },
    { time: "13:00", course: "Physics", room: "Lab 102", status: "upcoming" },
    { time: "15:00", course: "English Literature", room: "Room 401", status: "upcoming" },
];

// Mock announcements
const recentAnnouncements = [
    { id: 1, title: "Mid-term Exam Schedule", date: "Jan 10", isNew: true },
    { id: 2, title: "Library Extended Hours", date: "Jan 8", isNew: true },
    { id: 3, title: "New Course Registration", date: "Jan 5", isNew: false },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function StudentDashboard() {
    const { user } = useAuthStore();

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
        >
            {/* Welcome Header */}
            <motion.div variants={fadeInUp}>
                <h1 className="text-2xl sm:text-3xl font-bold">
                    Welcome back, <span className="gradient-text">{user?.full_name || "Student"}!</span>
                </h1>
                <p className="text-muted-foreground mt-1">
                    Here's what's happening with your courses today.
                </p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                <BookOpen className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{enrolledCourses.length}</p>
                                <p className="text-sm text-muted-foreground">Enrolled Courses</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-3/10 text-chart-3">
                                <TrendingUp className="h-6 w-6" />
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
                                <CheckCircle2 className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">92%</p>
                                <p className="text-sm text-muted-foreground">Attendance</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-4/10 text-chart-4">
                                <Award className="h-6 w-6" />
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
                    {/* Grade Progress Chart */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Grade Progress</CardTitle>
                                <CardDescription>Your academic performance over time</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[250px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={gradesData}>
                                            <defs>
                                                <linearGradient id="gradeGradient" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#06D6A0" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#06D6A0" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                            <XAxis dataKey="month" className="text-xs" />
                                            <YAxis domain={[0, 100]} className="text-xs" />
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
                                                fill="url(#gradeGradient)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Today's Schedule */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle>Today's Schedule</CardTitle>
                                    <CardDescription>Your classes for today</CardDescription>
                                </div>
                                <Link href="/dashboard/schedule">
                                    <Button variant="ghost" size="sm">
                                        View All <ArrowRight className="ml-1 h-4 w-4" />
                                    </Button>
                                </Link>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {todaySchedule.map((item, index) => (
                                        <div
                                            key={index}
                                            className={`flex items-center gap-4 p-3 rounded-lg transition-colors ${item.status === "current"
                                                    ? "bg-primary/10 border border-primary/20"
                                                    : item.status === "completed"
                                                        ? "bg-muted/50 opacity-60"
                                                        : "hover:bg-muted/50"
                                                }`}
                                        >
                                            <div className="flex items-center gap-2 w-20">
                                                <Clock className="h-4 w-4 text-muted-foreground" />
                                                <span className="text-sm font-medium">{item.time}</span>
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium">{item.course}</p>
                                                <p className="text-sm text-muted-foreground">{item.room}</p>
                                            </div>
                                            {item.status === "current" && (
                                                <Badge className="bg-primary text-primary-foreground">Now</Badge>
                                            )}
                                            {item.status === "completed" && (
                                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Attendance Pie Chart */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Attendance Overview</CardTitle>
                                <CardDescription>This semester</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[200px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={attendanceData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={50}
                                                outerRadius={80}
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
                                <div className="flex justify-center gap-4 mt-4">
                                    {attendanceData.map((item, index) => (
                                        <div key={index} className="flex items-center gap-2">
                                            <div
                                                className="w-3 h-3 rounded-full"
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

                    {/* Recent Announcements */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <div>
                                    <CardTitle className="flex items-center gap-2">
                                        <Bell className="h-5 w-5" />
                                        Announcements
                                    </CardTitle>
                                </div>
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
                                            className="flex items-start gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                                        >
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <p className="text-sm font-medium">{item.title}</p>
                                                    {item.isNew && (
                                                        <Badge variant="secondary" className="text-[10px] h-4 px-1">
                                                            New
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-xs text-muted-foreground">{item.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Enrolled Courses */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle>My Courses</CardTitle>
                                <Link href="/dashboard/courses">
                                    <Button variant="ghost" size="sm">
                                        View All
                                    </Button>
                                </Link>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {enrolledCourses.slice(0, 3).map((course) => (
                                        <div key={course.id} className="space-y-2">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium">{course.name}</p>
                                                    <p className="text-xs text-muted-foreground">{course.code}</p>
                                                </div>
                                                <Badge variant="outline">{course.progress}%</Badge>
                                            </div>
                                            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                                                <div
                                                    className="h-full bg-primary rounded-full transition-all"
                                                    style={{ width: `${course.progress}%` }}
                                                />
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
