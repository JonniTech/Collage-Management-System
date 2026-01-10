"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/auth";

// React Icons
import {
    FiGrid,
    FiSearch,
    FiPlus,
    FiUsers,
    FiBookOpen,
    FiMoreHorizontal,
    FiBriefcase,
} from "react-icons/fi";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// Mock Departments Data
const mockDepartments = [
    {
        id: 1,
        name: "Computer Science",
        code: "CS",
        head: "Dr. Alice Smith",
        students: 450,
        faculty: 25,
        courses: 42,
        description: "Focuses on software engineering, AI, and data science.",
        color: "bg-blue-500",
    },
    {
        id: 2,
        name: "Business Administration",
        code: "BA",
        head: "Prof. Michael Johnson",
        students: 320,
        faculty: 18,
        courses: 30,
        description: "Covers management, finance, marketing, and entrepreneurship.",
        color: "bg-green-500",
    },
    {
        id: 3,
        name: "Engineering",
        code: "ENG",
        head: "Dr. Robert Brown",
        students: 580,
        faculty: 40,
        courses: 55,
        description: "Civil, Mechanical, and Electrical engineering disciplines.",
        color: "bg-orange-500",
    },
    {
        id: 4,
        name: "Mathematics",
        code: "MTH",
        head: "Prof. Sarah Lee",
        students: 150,
        faculty: 12,
        courses: 20,
        description: "Pure and applied mathematics research and education.",
        color: "bg-purple-500",
    },
    {
        id: 5,
        name: "Arts & Humanities",
        code: "HUM",
        head: "Dr. James Wilson",
        students: 200,
        faculty: 15,
        courses: 25,
        description: "Literature, history, philosophy, and creative arts.",
        color: "bg-pink-500",
    },
];

export default function DepartmentsPage() {
    const { user } = useAuthStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [filteredDepts, setFilteredDepts] = useState(mockDepartments);

    useEffect(() => {
        const filtered = mockDepartments.filter(
            (dept) =>
                dept.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                dept.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
                dept.head.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredDepts(filtered);
    }, [searchQuery]);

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
                        <FiGrid className="h-7 w-7 text-primary" />
                        Departments
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Overview of university departments and faculties
                    </p>
                </div>
                {(user?.role === "admin") && (
                    <Button className="gap-2">
                        <FiPlus className="h-4 w-4" />
                        Add Department
                    </Button>
                )}
            </motion.div>

            {/* Search */}
            <motion.div variants={fadeInUp} className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search by name, code, or head of department..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 max-w-md"
                />
            </motion.div>

            {/* Grid */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredDepts.map((dept) => (
                    <motion.div key={dept.id} variants={fadeInUp} whileHover={{ y: -5 }}>
                        <Card className="h-full hover:shadow-lg transition-all duration-300 border-t-4" style={{ borderTopColor: dept.color.replace('bg-', 'var(--') }}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <div className={`p-2 rounded-lg ${dept.color} bg-opacity-10 text-primary`}>
                                        <FiBriefcase className={`h-6 w-6 ${dept.color.replace('bg-', 'text-')}`} />
                                    </div>
                                    <Badge variant="outline" className="font-mono">
                                        {dept.code}
                                    </Badge>
                                </div>
                                <CardTitle className="mt-4 text-xl">{dept.name}</CardTitle>
                                <CardDescription className="line-clamp-2 min-h-[40px]">
                                    {dept.description}
                                </CardDescription>
                            </CardHeader>

                            <CardContent>
                                <div className="grid grid-cols-3 gap-2 py-4 border-y border-dashed my-2">
                                    <div className="text-center">
                                        <p className="text-2xl font-bold">{dept.students}</p>
                                        <p className="text-xs text-muted-foreground flex justify-center items-center gap-1">
                                            <FiUsers className="h-3 w-3" /> Students
                                        </p>
                                    </div>
                                    <div className="text-center border-l border-r border-dashed">
                                        <p className="text-2xl font-bold">{dept.faculty}</p>
                                        <p className="text-xs text-muted-foreground flex justify-center items-center gap-1">
                                            <FiBriefcase className="h-3 w-3" /> Faculty
                                        </p>
                                    </div>
                                    <div className="text-center">
                                        <p className="text-2xl font-bold">{dept.courses}</p>
                                        <p className="text-xs text-muted-foreground flex justify-center items-center gap-1">
                                            <FiBookOpen className="h-3 w-3" /> Courses
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 mt-4">
                                    <Avatar className="h-8 w-8">
                                        <AvatarFallback className="bg-primary/10 text-primary text-xs">
                                            {dept.head.split(" ").map(n => n[0]).join("")}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="text-xs text-muted-foreground">Head of Department</p>
                                        <p className="text-sm font-medium">{dept.head}</p>
                                    </div>
                                </div>
                            </CardContent>

                            <CardFooter className="justify-end gap-2 pt-0">
                                <Button variant="ghost" size="sm">Details</Button>
                                {user?.role === "admin" && (
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <FiMoreHorizontal className="h-4 w-4" />
                                    </Button>
                                )}
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
}
