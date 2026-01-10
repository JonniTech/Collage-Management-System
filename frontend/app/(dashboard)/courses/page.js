"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuthStore } from "@/lib/auth";

// React Icons
import {
    FiSearch,
    FiFilter,
    FiGrid,
    FiList,
    FiClock,
    FiUsers,
    FiBookOpen,
    FiStar,
    FiArrowRight,
} from "react-icons/fi";
import {
    HiOutlineAcademicCap,
} from "react-icons/hi";

// Mock courses data
const allCourses = [
    {
        id: 1,
        code: "CS101",
        name: "Introduction to Computer Science",
        description: "Learn the fundamentals of programming and computer science concepts.",
        credits: 3,
        semester: 1,
        teacher: "Dr. Sarah Smith",
        department: "Computer Science",
        students: 45,
        schedule: "Mon, Wed 10:00 AM",
        enrolled: true,
        progress: 75,
        image: "💻",
    },
    {
        id: 2,
        code: "MTH201",
        name: "Calculus II",
        description: "Advanced calculus covering integration techniques and series.",
        credits: 4,
        semester: 2,
        teacher: "Prof. Michael Johnson",
        department: "Mathematics",
        students: 38,
        schedule: "Tue, Thu 9:00 AM",
        enrolled: true,
        progress: 60,
        image: "📐",
    },
    {
        id: 3,
        code: "PHY101",
        name: "Physics I",
        description: "Mechanics, thermodynamics, and waves.",
        credits: 4,
        semester: 1,
        teacher: "Dr. Emily Williams",
        department: "Physics",
        students: 52,
        schedule: "Mon, Wed, Fri 2:00 PM",
        enrolled: true,
        progress: 85,
        image: "⚛️",
    },
    {
        id: 4,
        code: "ENG102",
        name: "English Literature",
        description: "Explore classic and contemporary literature.",
        credits: 3,
        semester: 1,
        teacher: "Prof. James Davis",
        department: "English",
        students: 35,
        schedule: "Tue, Thu 11:00 AM",
        enrolled: true,
        progress: 45,
        image: "📚",
    },
    {
        id: 5,
        code: "CS201",
        name: "Data Structures",
        description: "Arrays, linked lists, trees, graphs, and algorithms.",
        credits: 4,
        semester: 2,
        teacher: "Dr. Sarah Smith",
        department: "Computer Science",
        students: 40,
        schedule: "Mon, Wed 2:00 PM",
        enrolled: false,
        image: "🔗",
    },
    {
        id: 6,
        code: "BUS101",
        name: "Introduction to Business",
        description: "Fundamentals of business management and entrepreneurship.",
        credits: 3,
        semester: 1,
        teacher: "Prof. Amanda Lee",
        department: "Business",
        students: 60,
        schedule: "Tue, Thu 3:00 PM",
        enrolled: false,
        image: "📊",
    },
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function CoursesPage() {
    const { user } = useAuthStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState("grid");
    const [activeTab, setActiveTab] = useState("enrolled");

    const filteredCourses = allCourses.filter((course) => {
        const matchesSearch =
            course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
            course.teacher.toLowerCase().includes(searchQuery.toLowerCase());

        if (activeTab === "enrolled") return matchesSearch && course.enrolled;
        if (activeTab === "available") return matchesSearch && !course.enrolled;
        return matchesSearch;
    });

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
                    <h1 className="text-2xl sm:text-3xl font-bold">Courses</h1>
                    <p className="text-muted-foreground mt-1">
                        Browse and manage your courses
                    </p>
                </div>
                {(user?.role === "admin" || user?.role === "teacher") && (
                    <Button className="gap-2">
                        <FiBookOpen className="h-4 w-4" />
                        Create Course
                    </Button>
                )}
            </motion.div>

            {/* Search and Filter */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search courses by name, code, or teacher..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon">
                        <FiFilter className="h-4 w-4" />
                    </Button>
                    <div className="flex items-center border rounded-lg p-1">
                        <Button
                            variant={viewMode === "grid" ? "default" : "ghost"}
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setViewMode("grid")}
                        >
                            <FiGrid className="h-4 w-4" />
                        </Button>
                        <Button
                            variant={viewMode === "list" ? "default" : "ghost"}
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setViewMode("list")}
                        >
                            <FiList className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </motion.div>

            {/* Tabs */}
            <motion.div variants={fadeInUp}>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList>
                        <TabsTrigger value="enrolled" className="gap-2">
                            <HiOutlineAcademicCap className="h-4 w-4" />
                            My Courses ({allCourses.filter(c => c.enrolled).length})
                        </TabsTrigger>
                        <TabsTrigger value="available" className="gap-2">
                            <FiBookOpen className="h-4 w-4" />
                            Available ({allCourses.filter(c => !c.enrolled).length})
                        </TabsTrigger>
                        <TabsTrigger value="all" className="gap-2">
                            All Courses ({allCourses.length})
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value={activeTab} className="mt-6">
                        {viewMode === "grid" ? (
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                                {filteredCourses.map((course) => (
                                    <motion.div
                                        key={course.id}
                                        variants={fadeInUp}
                                        whileHover={{ y: -4 }}
                                        className="group"
                                    >
                                        <Card className="h-full hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 hover:border-primary/30">
                                            <CardHeader>
                                                <div className="flex items-start justify-between">
                                                    <div className="text-4xl mb-2">{course.image}</div>
                                                    <Badge variant={course.enrolled ? "default" : "outline"}>
                                                        {course.enrolled ? "Enrolled" : "Available"}
                                                    </Badge>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge variant="secondary">{course.code}</Badge>
                                                    <Badge variant="outline">{course.credits} Credits</Badge>
                                                </div>
                                                <CardTitle className="group-hover:text-primary transition-colors mt-2">
                                                    {course.name}
                                                </CardTitle>
                                                <CardDescription className="line-clamp-2">
                                                    {course.description}
                                                </CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                        <Avatar className="h-6 w-6">
                                                            <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                                                                {course.teacher.split(" ").map(n => n[0]).join("")}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <span>{course.teacher}</span>
                                                    </div>
                                                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                                                        <span className="flex items-center gap-1">
                                                            <FiClock className="h-3 w-3" />
                                                            {course.schedule}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <FiUsers className="h-3 w-3" />
                                                            {course.students}
                                                        </span>
                                                    </div>

                                                    {course.enrolled && course.progress !== undefined && (
                                                        <div className="space-y-1">
                                                            <div className="flex items-center justify-between text-xs">
                                                                <span>Progress</span>
                                                                <span className="font-medium">{course.progress}%</span>
                                                            </div>
                                                            <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                                                                <div
                                                                    className="h-full bg-primary rounded-full transition-all"
                                                                    style={{ width: `${course.progress}%` }}
                                                                />
                                                            </div>
                                                        </div>
                                                    )}

                                                    <Button
                                                        variant={course.enrolled ? "outline" : "default"}
                                                        className="w-full mt-2 group-hover:bg-primary group-hover:text-primary-foreground"
                                                    >
                                                        {course.enrolled ? "View Course" : "Enroll Now"}
                                                        <FiArrowRight className="ml-2 h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {filteredCourses.map((course) => (
                                    <motion.div key={course.id} variants={fadeInUp}>
                                        <Card className="hover:border-primary/30 transition-colors">
                                            <CardContent className="p-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="text-3xl">{course.image}</div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Badge variant="secondary">{course.code}</Badge>
                                                            <Badge variant={course.enrolled ? "default" : "outline"}>
                                                                {course.enrolled ? "Enrolled" : "Available"}
                                                            </Badge>
                                                        </div>
                                                        <h3 className="font-semibold truncate">{course.name}</h3>
                                                        <p className="text-sm text-muted-foreground truncate">
                                                            {course.teacher} • {course.schedule}
                                                        </p>
                                                    </div>
                                                    <div className="hidden sm:flex items-center gap-4">
                                                        <div className="text-center">
                                                            <p className="text-lg font-bold">{course.students}</p>
                                                            <p className="text-xs text-muted-foreground">Students</p>
                                                        </div>
                                                        <div className="text-center">
                                                            <p className="text-lg font-bold">{course.credits}</p>
                                                            <p className="text-xs text-muted-foreground">Credits</p>
                                                        </div>
                                                    </div>
                                                    <Button variant="outline" size="sm">
                                                        View
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {filteredCourses.length === 0 && (
                            <div className="text-center py-12">
                                <FiBookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="text-lg font-medium">No courses found</h3>
                                <p className="text-muted-foreground">
                                    Try adjusting your search or filters
                                </p>
                            </div>
                        )}
                    </TabsContent>
                </Tabs>
            </motion.div>
        </motion.div>
    );
}
