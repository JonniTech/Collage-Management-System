"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/lib/auth";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

// React Icons
import {
    FiTrendingUp,
    FiTrendingDown,
    FiAward,
    FiDownload,
} from "react-icons/fi";
import { HiOutlineAcademicCap } from "react-icons/hi";

// Mock grades data
const courseGrades = [
    {
        id: 1,
        code: "CS101",
        name: "Computer Science 101",
        teacher: "Dr. Sarah Smith",
        grades: [
            { type: "Assignment 1", score: 92, maxScore: 100, date: "Sep 15" },
            { type: "Quiz 1", score: 18, maxScore: 20, date: "Sep 25" },
            { type: "Midterm", score: 85, maxScore: 100, date: "Oct 15" },
            { type: "Assignment 2", score: 88, maxScore: 100, date: "Nov 1" },
            { type: "Quiz 2", score: 17, maxScore: 20, date: "Nov 15" },
        ],
        currentGrade: "A-",
        percentage: 88,
        trend: "up",
    },
    {
        id: 2,
        code: "MTH201",
        name: "Calculus II",
        teacher: "Prof. Michael Johnson",
        grades: [
            { type: "Assignment 1", score: 78, maxScore: 100, date: "Sep 12" },
            { type: "Quiz 1", score: 15, maxScore: 20, date: "Sep 22" },
            { type: "Midterm", score: 82, maxScore: 100, date: "Oct 12" },
            { type: "Assignment 2", score: 85, maxScore: 100, date: "Oct 28" },
        ],
        currentGrade: "B+",
        percentage: 82,
        trend: "up",
    },
    {
        id: 3,
        code: "PHY101",
        name: "Physics I",
        teacher: "Dr. Emily Williams",
        grades: [
            { type: "Lab Report 1", score: 95, maxScore: 100, date: "Sep 18" },
            { type: "Quiz 1", score: 19, maxScore: 20, date: "Sep 28" },
            { type: "Midterm", score: 88, maxScore: 100, date: "Oct 18" },
            { type: "Lab Report 2", score: 92, maxScore: 100, date: "Nov 5" },
        ],
        currentGrade: "A",
        percentage: 91,
        trend: "stable",
    },
    {
        id: 4,
        code: "ENG102",
        name: "English Literature",
        teacher: "Prof. James Davis",
        grades: [
            { type: "Essay 1", score: 75, maxScore: 100, date: "Sep 20" },
            { type: "Participation", score: 80, maxScore: 100, date: "Oct 1" },
            { type: "Midterm", score: 78, maxScore: 100, date: "Oct 20" },
        ],
        currentGrade: "B",
        percentage: 78,
        trend: "down",
    },
];

const semesterGPA = [
    { semester: "Fall 2023", gpa: 3.2 },
    { semester: "Spring 2024", gpa: 3.4 },
    { semester: "Fall 2024", gpa: 3.6 },
    { semester: "Spring 2025", gpa: 3.5 },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function GradesPage() {
    const { user } = useAuthStore();
    const [selectedCourse, setSelectedCourse] = useState(courseGrades[0]);

    const getGradeColor = (grade) => {
        if (grade.startsWith("A")) return "text-green-500";
        if (grade.startsWith("B")) return "text-blue-500";
        if (grade.startsWith("C")) return "text-yellow-500";
        return "text-red-500";
    };

    const overallGPA = 3.5;
    const totalCredits = 45;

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
                        <HiOutlineAcademicCap className="h-7 w-7 text-primary" />
                        Grades
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        View your academic performance
                    </p>
                </div>
                <Button variant="outline" className="gap-2">
                    <FiDownload className="h-4 w-4" />
                    Download Transcript
                </Button>
            </motion.div>

            {/* Summary Cards */}
            <motion.div variants={fadeInUp} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                <FiAward className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{overallGPA.toFixed(2)}</p>
                                <p className="text-sm text-muted-foreground">Overall GPA</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 rounded-xl bg-chart-3/10 text-chart-3">
                                <HiOutlineAcademicCap className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold">{totalCredits}</p>
                                <p className="text-sm text-muted-foreground">Total Credits</p>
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
                                <p className="text-2xl font-bold">85%</p>
                                <p className="text-sm text-muted-foreground">Avg. Score</p>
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
                                <p className="text-2xl font-bold">2</p>
                                <p className="text-sm text-muted-foreground">Dean's List</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* GPA Trend */}
            <motion.div variants={fadeInUp}>
                <Card>
                    <CardHeader>
                        <CardTitle>GPA Trend</CardTitle>
                        <CardDescription>Your academic performance over semesters</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={semesterGPA}>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                                    <XAxis dataKey="semester" className="text-xs" />
                                    <YAxis domain={[0, 4]} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "hsl(var(--card))",
                                            border: "1px solid hsl(var(--border))",
                                            borderRadius: "8px",
                                        }}
                                    />
                                    <Bar dataKey="gpa" fill="#06D6A0" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Course Grades */}
            <motion.div variants={fadeInUp}>
                <Card>
                    <CardHeader>
                        <CardTitle>Course Grades</CardTitle>
                        <CardDescription>Detailed breakdown by course</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs value={selectedCourse.code} onValueChange={(val) => setSelectedCourse(courseGrades.find(c => c.code === val))}>
                            <TabsList className="w-full justify-start overflow-x-auto">
                                {courseGrades.map((course) => (
                                    <TabsTrigger key={course.code} value={course.code} className="gap-2">
                                        {course.code}
                                        <Badge variant="secondary" className={getGradeColor(course.currentGrade)}>
                                            {course.currentGrade}
                                        </Badge>
                                    </TabsTrigger>
                                ))}
                            </TabsList>

                            {courseGrades.map((course) => (
                                <TabsContent key={course.code} value={course.code} className="mt-6">
                                    <div className="space-y-6">
                                        {/* Course Header */}
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-lg font-semibold">{course.name}</h3>
                                                <p className="text-sm text-muted-foreground">{course.teacher}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-3xl font-bold ${getGradeColor(course.currentGrade)}`}>
                                                        {course.currentGrade}
                                                    </span>
                                                    {course.trend === "up" && <FiTrendingUp className="h-5 w-5 text-green-500" />}
                                                    {course.trend === "down" && <FiTrendingDown className="h-5 w-5 text-red-500" />}
                                                </div>
                                                <p className="text-sm text-muted-foreground">{course.percentage}%</p>
                                            </div>
                                        </div>

                                        {/* Grade Details */}
                                        <div className="space-y-3">
                                            {course.grades.map((grade, index) => (
                                                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                                    <div>
                                                        <p className="font-medium">{grade.type}</p>
                                                        <p className="text-sm text-muted-foreground">{grade.date}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-bold">{grade.score}/{grade.maxScore}</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {Math.round((grade.score / grade.maxScore) * 100)}%
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </TabsContent>
                            ))}
                        </Tabs>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
