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
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
} from "recharts";

// React Icons
import {
    FiUsers,
    FiBookOpen,
    FiCalendar,
    FiClipboard,
    FiTrendingUp,
    FiClock,
    FiCheckCircle,
    FiAlertCircle,
    FiArrowRight,
    FiEdit3,
    FiFileText,
} from "react-icons/fi";
import {
    HiOutlineAcademicCap,
    HiOutlineUserGroup,
    HiOutlineDocumentText,
} from "react-icons/hi";

// Mock data
const gradeDistribution = [
    { grade: "A", students: 25, color: "#06D6A0" },
    { grade: "B", students: 35, color: "#118AB2" },
    { grade: "C", students: 20, color: "#FFD166" },
    { grade: "D", students: 12, color: "#F78C6B" },
    { grade: "F", students: 8, color: "#EF476F" },
];

const attendanceTrend = [
    { week: "W1", rate: 92 },
    { week: "W2", rate: 88 },
    { week: "W3", rate: 95 },
    { week: "W4", rate: 90 },
    { week: "W5", rate: 87 },
    { week: "W6", rate: 93 },
];

const myCourses = [
    { id: 1, name: "Computer Science 101", code: "CS101", students: 45, nextClass: "Today 10:00 AM" },
    { id: 2, name: "Data Structures", code: "CS201", students: 38, nextClass: "Today 2:00 PM" },
    { id: 3, name: "Algorithms", code: "CS301", students: 32, nextClass: "Tomorrow 9:00 AM" },
];

const pendingTasks = [
    { id: 1, title: "Grade CS101 Midterm", due: "Jan 12", priority: "high" },
    { id: 2, title: "Prepare CS201 Lab", due: "Jan 13", priority: "medium" },
    { id: 3, title: "Review CS301 Projects", due: "Jan 15", priority: "low" },
];

const todaySchedule = [
    { time: "08:00", course: "CS101 - Lecture", room: "Room 301", status: "completed" },
    { time: "10:00", course: "CS201 - Lab Session", room: "Lab 102", status: "current" },
    { time: "14:00", course: "CS101 - Tutorial", room: "Room 205", status: "upcoming" },
    { time: "16:00", course: "Office Hours", room: "Office 401", status: "upcoming" },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function TeacherDashboard() {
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
                    Welcome back, <span className="gradient-text">{user?.full_name || "Professor"}!</span>
                </h1>
                <p className="text-muted-foreground mt-1">
                    Here's an overview of your classes and students.
                </p>
            </motion.div>

            {/* Quick Stats */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                <FiBookOpen className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{myCourses.length}</p>
                                <p className="text-sm text-muted-foreground">Courses Teaching</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-3/10 text-chart-3">
                                <HiOutlineUserGroup className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">115</p>
                                <p className="text-sm text-muted-foreground">Total Students</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-4/10 text-chart-4">
                                <FiClipboard className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{pendingTasks.length}</p>
                                <p className="text-sm text-muted-foreground">Pending Tasks</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-green-500/10 text-green-500">
                                <FiTrendingUp className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">91%</p>
                                <p className="text-sm text-muted-foreground">Avg. Attendance</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Main Content Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Column - Charts */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Grade Distribution Chart */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <HiOutlineAcademicCap className="h-5 w-5" />
                                    Grade Distribution
                                </CardTitle>
                                <CardDescription>Overall student performance across all courses</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[250px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={gradeDistribution}>
                                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                            <XAxis dataKey="grade" />
                                            <YAxis />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--card))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Bar dataKey="students" radius={[4, 4, 0, 0]}>
                                                {gradeDistribution.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Attendance Trend */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <FiUsers className="h-5 w-5" />
                                    Attendance Trend
                                </CardTitle>
                                <CardDescription>Weekly attendance rate across your courses</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[200px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <LineChart data={attendanceTrend}>
                                            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                            <XAxis dataKey="week" />
                                            <YAxis domain={[80, 100]} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: "hsl(var(--card))",
                                                    border: "1px solid hsl(var(--border))",
                                                    borderRadius: "8px",
                                                }}
                                            />
                                            <Line
                                                type="monotone"
                                                dataKey="rate"
                                                stroke="#06D6A0"
                                                strokeWidth={2}
                                                dot={{ fill: "#06D6A0", strokeWidth: 2 }}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Today's Schedule */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <FiCalendar className="h-5 w-5" />
                                    Today's Schedule
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {todaySchedule.map((item, index) => (
                                        <div
                                            key={index}
                                            className={`flex items-center gap-3 p-2 rounded-lg ${item.status === "current"
                                                    ? "bg-primary/10 border border-primary/20"
                                                    : item.status === "completed"
                                                        ? "opacity-50"
                                                        : ""
                                                }`}
                                        >
                                            <div className="text-xs font-medium w-12">{item.time}</div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium">{item.course}</p>
                                                <p className="text-xs text-muted-foreground">{item.room}</p>
                                            </div>
                                            {item.status === "current" && (
                                                <Badge className="text-[10px]">Now</Badge>
                                            )}
                                            {item.status === "completed" && (
                                                <FiCheckCircle className="h-4 w-4 text-green-500" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Pending Tasks */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <FiFileText className="h-5 w-5" />
                                    Pending Tasks
                                </CardTitle>
                                <Button variant="ghost" size="sm">
                                    View All
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {pendingTasks.map((task) => (
                                        <div
                                            key={task.id}
                                            className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`w-2 h-2 rounded-full ${task.priority === "high"
                                                            ? "bg-red-500"
                                                            : task.priority === "medium"
                                                                ? "bg-yellow-500"
                                                                : "bg-green-500"
                                                        }`}
                                                />
                                                <div>
                                                    <p className="text-sm font-medium">{task.title}</p>
                                                    <p className="text-xs text-muted-foreground">Due: {task.due}</p>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <FiEdit3 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* My Courses */}
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <FiBookOpen className="h-5 w-5" />
                                    My Courses
                                </CardTitle>
                                <Link href="/dashboard/courses">
                                    <Button variant="ghost" size="sm">
                                        Manage
                                    </Button>
                                </Link>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-3">
                                    {myCourses.map((course) => (
                                        <div
                                            key={course.id}
                                            className="p-3 rounded-lg border hover:border-primary/50 transition-colors cursor-pointer"
                                        >
                                            <div className="flex items-center justify-between mb-1">
                                                <p className="font-medium">{course.name}</p>
                                                <Badge variant="outline">{course.code}</Badge>
                                            </div>
                                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <FiUsers className="h-3 w-3" />
                                                    {course.students} students
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <FiClock className="h-3 w-3" />
                                                    {course.nextClass}
                                                </span>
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
