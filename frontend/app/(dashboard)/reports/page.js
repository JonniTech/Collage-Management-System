"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/lib/auth";
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

import {
    FiDownload,
    FiPrinter,
    FiShare2,
    FiTrendingUp,
    FiUsers,
    FiDollarSign,
    FiActivity
} from "react-icons/fi";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// Mock Data
const admissionData = [
    { year: '2020', applicants: 1200, admitted: 800, enrolled: 750 },
    { year: '2021', applicants: 1500, admitted: 950, enrolled: 900 },
    { year: '2022', applicants: 1800, admitted: 1100, enrolled: 1050 },
    { year: '2023', applicants: 2200, admitted: 1300, enrolled: 1200 },
    { year: '2024', applicants: 2500, admitted: 1450, enrolled: 1350 },
];

const performanceData = [
    { subject: 'CS', avg: 85, max: 98, passing: 92 },
    { subject: 'Math', avg: 78, max: 95, passing: 85 },
    { subject: 'Phys', avg: 82, max: 96, passing: 88 },
    { subject: 'Eng', avg: 75, max: 92, passing: 95 },
    { subject: 'Bio', avg: 88, max: 99, passing: 90 },
];

const demographicData = [
    { name: 'Male', value: 55, color: '#06D6A0' },
    { name: 'Female', value: 45, color: '#118AB2' },
];

const attendanceTrends = [
    { month: 'Jan', attendance: 92 },
    { month: 'Feb', attendance: 88 },
    { month: 'Mar', attendance: 94 },
    { month: 'Apr', attendance: 85 },
    { month: 'May', attendance: 82 },
    { month: 'Jun', attendance: 90 },
];

export default function ReportsPage() {
    const { user } = useAuthStore();
    const [period, setPeriod] = useState("year");

    if (user?.role !== "admin" && user?.role !== "teacher") {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
                <p className="text-muted-foreground">You do not have permission to view system reports.</p>
            </div>
        );
    }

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
                        <FiActivity className="h-7 w-7 text-primary" />
                        Analytics & Reports
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        System-wide data analysis and reporting
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" className="gap-2">
                        <FiPrinter className="h-4 w-4" /> Print
                    </Button>
                    <Button className="gap-2">
                        <FiDownload className="h-4 w-4" /> Export CSV
                    </Button>
                </div>
            </motion.div>

            {/* Quick Stats Row */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Total Enrollment</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold">1,350</span>
                                    <span className="text-xs text-green-500 flex items-center">
                                        <FiTrendingUp className="mr-0.5" /> +12%
                                    </span>
                                </div>
                            </div>
                            <div className="p-3 bg-primary/10 rounded-full text-primary">
                                <FiUsers className="h-5 w-5" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Avg. Attendance</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold">88.5%</span>
                                    <span className="text-xs text-red-500 flex items-center">
                                        <FiTrendingUp className="mr-0.5 rotate-180" /> -2.1%
                                    </span>
                                </div>
                            </div>
                            <div className="p-3 bg-blue-500/10 rounded-full text-blue-500">
                                <FiActivity className="h-5 w-5" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Revenue (YTD)</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold">$2.4M</span>
                                    <span className="text-xs text-green-500 flex items-center">
                                        <FiTrendingUp className="mr-0.5" /> +8.5%
                                    </span>
                                </div>
                            </div>
                            <div className="p-3 bg-green-500/10 rounded-full text-green-500">
                                <FiDollarSign className="h-5 w-5" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Pass Rate</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold">94.2%</span>
                                    <span className="text-xs text-green-500 flex items-center">
                                        <FiTrendingUp className="mr-0.5" /> +0.5%
                                    </span>
                                </div>
                            </div>
                            <div className="p-3 bg-purple-500/10 rounded-full text-purple-500">
                                <FiActivity className="h-5 w-5" />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Main Charts Area */}
            <Tabs defaultValue="admissions" className="space-y-4">
                <div className="flex items-center justify-between">
                    <TabsList>
                        <TabsTrigger value="admissions">Admissions</TabsTrigger>
                        <TabsTrigger value="academic">Academic Performance</TabsTrigger>
                        <TabsTrigger value="demographics">Demographics</TabsTrigger>
                    </TabsList>
                    <div className="hidden sm:flex gap-2 text-sm">
                        <Button variant={period === "month" ? "default" : "ghost"} size="sm" onClick={() => setPeriod("month")}>Month</Button>
                        <Button variant={period === "quarter" ? "default" : "ghost"} size="sm" onClick={() => setPeriod("quarter")}>Quarter</Button>
                        <Button variant={period === "year" ? "default" : "ghost"} size="sm" onClick={() => setPeriod("year")}>Year</Button>
                    </div>
                </div>

                <TabsContent value="admissions" className="space-y-4">
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Admission & Enrollment Trends</CardTitle>
                                <CardDescription>Comparative view of applicants vs admissions over last 5 years</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[400px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <AreaChart data={admissionData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="colorApplicants" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                                </linearGradient>
                                                <linearGradient id="colorEnrolled" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                                                    <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <XAxis dataKey="year" />
                                            <YAxis />
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                            <Tooltip
                                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            />
                                            <Legend />
                                            <Area type="monotone" dataKey="applicants" stroke="#8884d8" fillOpacity={1} fill="url(#colorApplicants)" />
                                            <Area type="monotone" dataKey="enrolled" stroke="#82ca9d" fillOpacity={1} fill="url(#colorEnrolled)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </TabsContent>

                <TabsContent value="academic" className="space-y-4">
                    <motion.div variants={fadeInUp}>
                        <Card>
                            <CardHeader>
                                <CardTitle>Academic Performance by Subject</CardTitle>
                                <CardDescription>Average vs Maximum scores across departments</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="h-[400px]">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={performanceData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                            <XAxis dataKey="subject" />
                                            <YAxis />
                                            <Tooltip
                                                cursor={{ fill: 'transparent' }}
                                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                            />
                                            <Legend />
                                            <Bar dataKey="avg" name="Average Score" fill="#06D6A0" radius={[4, 4, 0, 0]} />
                                            <Bar dataKey="max" name="Highest Score" fill="#118AB2" radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </TabsContent>

                <TabsContent value="demographics" className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <motion.div variants={fadeInUp}>
                            <Card className="h-full">
                                <CardHeader>
                                    <CardTitle>Student Gender Ratio</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-[300px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <PieChart>
                                                <Pie
                                                    data={demographicData}
                                                    cx="50%"
                                                    cy="50%"
                                                    innerRadius={60}
                                                    outerRadius={80}
                                                    fill="#8884d8"
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                >
                                                    {demographicData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                                    ))}
                                                </Pie>
                                                <Tooltip />
                                                <Legend />
                                            </PieChart>
                                        </ResponsiveContainer>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                        <motion.div variants={fadeInUp}>
                            <Card className="h-full">
                                <CardHeader>
                                    <CardTitle>Average Attendance Trend</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="h-[300px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={attendanceTrends}>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                                                <XAxis dataKey="month" />
                                                <YAxis domain={[0, 100]} />
                                                <Tooltip />
                                                <Line type="monotone" dataKey="attendance" stroke="#EF476F" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </TabsContent>
            </Tabs>
        </motion.div>
    );
}
