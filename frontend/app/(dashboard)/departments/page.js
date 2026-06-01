"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthStore } from "@/lib/auth";
import api from "@/lib/api";

// React Icons
import {
    FiGrid,
    FiSearch,
    FiPlus,
    FiUsers,
    FiBookOpen,
    FiSettings,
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

export default function DepartmentsPage() {
    const { user } = useAuthStore();
    const [searchQuery, setSearchQuery] = useState("");
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDepartments = async () => {
        try {
            setLoading(true);
            const response = await api.get("/departments/");
            setDepartments(response.data);
        } catch (error) {
            console.error("Failed to fetch departments", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDepartments();
    }, []);

    const filteredDepts = departments.filter(
        (dept) =>
            dept.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dept.code?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-8"
        >
            {/* Header */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        Departments
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Manage academic divisions and hierarchy
                    </p>
                </div>
                {(user?.role === "admin") && (
                    <Button className="gap-2" size="lg">
                        <FiPlus className="h-5 w-5" />
                        New Department
                    </Button>
                )}
            </motion.div>

            {/* Search */}
            <motion.div variants={fadeInUp} className="relative max-w-2xl">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    placeholder="Search departments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-12 h-12 text-base"
                />
            </motion.div>

            {/* Grid */}
            <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    [...Array(6)].map((_, i) => (
                        <Card key={i} className="animate-pulse">
                            <CardHeader>
                                <div className="h-6 w-3/4 bg-muted rounded" />
                                <div className="h-4 w-1/4 bg-muted rounded mt-2" />
                            </CardHeader>
                            <CardContent>
                                <div className="h-20 bg-muted rounded" />
                            </CardContent>
                        </Card>
                    ))
                ) : filteredDepts.map((dept, index) => (
                    <motion.div
                        key={dept.id}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                    >
                        <Card className="shadow-sm hover:shadow-md transition-shadow">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-lg font-bold truncate pr-4">
                                    {dept.name}
                                </CardTitle>
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <FiBriefcase className="h-5 w-5" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm font-semibold text-muted-foreground mb-4">
                                    {dept.code}
                                </p>
                                <p className="text-sm text-muted-foreground line-clamp-2 h-10 mb-6">
                                    {dept.description || "Experimental research and academic division focused on innovation and excellence."}
                                </p>

                                <div className="grid grid-cols-2 gap-4 py-4 border-y border-border">
                                    <div>
                                        <p className="text-xl font-bold">--</p>
                                        <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1 mt-1">
                                            <FiUsers className="h-3 w-3" /> Students
                                        </p>
                                    </div>
                                    <div className="border-l border-border pl-4">
                                        <p className="text-xl font-bold">--</p>
                                        <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1 mt-1">
                                            <FiBookOpen className="h-3 w-3" /> Courses
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-6">
                                    <div className="flex items-center gap-3">
                                        <Avatar className="h-8 w-8">
                                            <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                                                DH
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="text-xs">
                                            <p className="font-semibold">Head of Dept.</p>
                                            <p className="text-muted-foreground">Leadership</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                        <FiSettings className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {!loading && filteredDepts.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 text-muted-foreground opacity-50">
                    <FiGrid className="h-16 w-16 mb-4" />
                    <p className="text-xl font-medium">No departments found</p>
                </div>
            )}
        </motion.div>
    );
}
