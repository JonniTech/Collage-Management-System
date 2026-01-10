"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/lib/auth";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

// React Icons
import {
    FiCheck,
    FiX,
    FiClock,
    FiCalendar,
    FiChevronLeft,
    FiChevronRight,
    FiDownload,
} from "react-icons/fi";
import { HiOutlineClipboardCheck } from "react-icons/hi";

// Mock data
const attendanceSummary = [
    { name: "Present", value: 85, color: "#06D6A0" },
    { name: "Late", value: 8, color: "#FFD166" },
    { name: "Absent", value: 5, color: "#EF476F" },
    { name: "Excused", value: 2, color: "#118AB2" },
];

const courseAttendance = [
    { code: "CS101", name: "Computer Science 101", present: 22, late: 2, absent: 1, total: 25, percentage: 92 },
    { code: "MTH201", name: "Calculus II", present: 18, late: 3, absent: 2, total: 23, percentage: 83 },
    { code: "PHY101", name: "Physics I", present: 20, late: 1, absent: 0, total: 21, percentage: 98 },
    { code: "ENG102", name: "English Literature", present: 15, late: 2, absent: 3, total: 20, percentage: 80 },
];

const monthlyCalendar = {
    month: "January 2025",
    days: [
        { date: 1, day: "Wed", status: null },
        { date: 2, day: "Thu", status: "present" },
        { date: 3, day: "Fri", status: "present" },
        { date: 4, day: "Sat", status: null },
        { date: 5, day: "Sun", status: null },
        { date: 6, day: "Mon", status: "present" },
        { date: 7, day: "Tue", status: "late" },
        { date: 8, day: "Wed", status: "present" },
        { date: 9, day: "Thu", status: "present" },
        { date: 10, day: "Fri", status: "present" },
        { date: 11, day: "Sat", status: null },
        { date: 12, day: "Sun", status: null },
        { date: 13, day: "Mon", status: null }, // Today
        { date: 14, day: "Tue", status: null },
        // ... rest of month
    ],
};

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function AttendancePage() {
    const { user } = useAuthStore();
    const [selectedCourse, setSelectedCourse] = useState("all");

    const getStatusIcon = (status) => {
        switch (status) {
            case "present": return <FiCheck className="h-4 w-4 text-green-500" />;
            case "late": return <FiClock className="h-4 w-4 text-yellow-500" />;
            case "absent": return <FiX className="h-4 w-4 text-red-500" />;
            case "excused": return <FiCalendar className="h-4 w-4 text-blue-500" />;
            default: return null;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "present": return "bg-green-500";
            case "late": return "bg-yellow-500";
            case "absent": return "bg-red-500";
            case "excused": return "bg-blue-500";
            default: return "bg-muted";
        }
    };

    const overallPercentage = 88;

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-6"
        >
            {/* Header */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
                        <HiOutlineClipboardCheck className="h-7 w-7 text-primary" />
                        Attendance
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Track your class attendance record
                    </p>
                </div>
                <Button variant="outline" className="gap-2">
                    <FiDownload className="h-4 w-4" />
                    Export Report
                </Button>
            </motion.div>

            {/* Summary Cards */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {attendanceSummary.map((item, index) => (
                    <Card key={index}>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div
                                    className="p-3 rounded-xl"
                                    style={{ backgroundColor: item.color + "20" }}
                                >
                                    {item.name === "Present" && <FiCheck className="h-6 w-6" style={{ color: item.color }} />}
                                    {item.name === "Late" && <FiClock className="h-6 w-6" style={{ color: item.color }} />}
                                    {item.name === "Absent" && <FiX className="h-6 w-6" style={{ color: item.color }} />}
                                    {item.name === "Excused" && <FiCalendar className="h-6 w-6" style={{ color: item.color }} />}
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">{item.value}%</p>
                                    <p className="text-sm text-muted-foreground">{item.name}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left - Pie Chart */}
                <motion.div variants={fadeInUp}>
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Overall Attendance</CardTitle>
                            <CardDescription>This semester</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={attendanceSummary}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={90}
                                            paddingAngle={2}
                                            dataKey="value"
                                        >
                                            {attendanceSummary.map((entry, index) => (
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
                            <div className="text-center mt-4">
                                <p className="text-4xl font-bold text-primary">{overallPercentage}%</p>
                                <p className="text-sm text-muted-foreground">Overall Attendance Rate</p>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-4">
                                {attendanceSummary.map((item, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                        <span className="text-xs text-muted-foreground">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Right - Course Breakdown */}
                <motion.div variants={fadeInUp} className="lg:col-span-2">
                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Attendance by Course</CardTitle>
                            <CardDescription>Breakdown per subject</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {courseAttendance.map((course, index) => (
                                    <div key={index} className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline">{course.code}</Badge>
                                                <span className="font-medium">{course.name}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm">
                                                <span className="flex items-center gap-1 text-green-500">
                                                    <FiCheck className="h-3 w-3" /> {course.present}
                                                </span>
                                                <span className="flex items-center gap-1 text-yellow-500">
                                                    <FiClock className="h-3 w-3" /> {course.late}
                                                </span>
                                                <span className="flex items-center gap-1 text-red-500">
                                                    <FiX className="h-3 w-3" /> {course.absent}
                                                </span>
                                                <Badge className={course.percentage >= 85 ? "bg-green-500" : course.percentage >= 75 ? "bg-yellow-500" : "bg-red-500"}>
                                                    {course.percentage}%
                                                </Badge>
                                            </div>
                                        </div>
                                        <div className="h-2 rounded-full bg-muted overflow-hidden flex">
                                            <div className="bg-green-500" style={{ width: `${(course.present / course.total) * 100}%` }} />
                                            <div className="bg-yellow-500" style={{ width: `${(course.late / course.total) * 100}%` }} />
                                            <div className="bg-red-500" style={{ width: `${(course.absent / course.total) * 100}%` }} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Calendar View */}
            <motion.div variants={fadeInUp}>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div>
                            <CardTitle>Attendance Calendar</CardTitle>
                            <CardDescription>{monthlyCalendar.month}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8">
                                <FiChevronLeft className="h-4 w-4" />
                            </Button>
                            <Button variant="outline" size="icon" className="h-8 w-8">
                                <FiChevronRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-7 gap-2">
                            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                                    {day}
                                </div>
                            ))}
                            {/* Empty cells for offset */}
                            {[...Array(3)].map((_, i) => (
                                <div key={`empty-${i}`} className="aspect-square" />
                            ))}
                            {monthlyCalendar.days.map((day, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.05 }}
                                    className={`aspect-square rounded-lg flex flex-col items-center justify-center cursor-pointer transition-colors ${day.date === 13 ? "ring-2 ring-primary" : ""
                                        } ${day.status ? "hover:opacity-80" : "bg-muted/30 hover:bg-muted/50"}`}
                                    style={day.status ? { backgroundColor: getStatusColor(day.status).replace("bg-", "") === "muted" ? "" : attendanceSummary.find(s => s.name.toLowerCase() === day.status)?.color + "20" } : {}}
                                >
                                    <span className={`text-sm font-medium ${day.date === 13 ? "text-primary" : ""}`}>
                                        {day.date}
                                    </span>
                                    {getStatusIcon(day.status)}
                                </motion.div>
                            ))}
                        </div>

                        {/* Legend */}
                        <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-green-500/20 flex items-center justify-center">
                                    <FiCheck className="h-3 w-3 text-green-500" />
                                </div>
                                <span className="text-sm text-muted-foreground">Present</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-yellow-500/20 flex items-center justify-center">
                                    <FiClock className="h-3 w-3 text-yellow-500" />
                                </div>
                                <span className="text-sm text-muted-foreground">Late</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-red-500/20 flex items-center justify-center">
                                    <FiX className="h-3 w-3 text-red-500" />
                                </div>
                                <span className="text-sm text-muted-foreground">Absent</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded bg-blue-500/20 flex items-center justify-center">
                                    <FiCalendar className="h-3 w-3 text-blue-500" />
                                </div>
                                <span className="text-sm text-muted-foreground">Excused</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
