"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as party from "party-js";
import { cn } from "@/lib/utils";
import { playSound } from "@/lib/sounds";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useAuthStore } from "@/lib/auth";
import api from "@/lib/api";

// React Icons
import {
    FiSearch,
    FiFilter,
    FiMoreVertical,
    FiPlus,
    FiEdit2,
    FiTrash2,
    FiBookOpen,
    FiArrowRight,
    FiClock,
    FiUsers,
    FiHash,
    FiGrid,
    FiList
} from "react-icons/fi";

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

export default function CoursesPage() {
    const { user: currentUser } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const [courses, setCourses] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [viewMode, setViewMode] = useState("grid");

    // Data for dropdowns
    const [teachers, setTeachers] = useState([]);
    const [departments, setDepartments] = useState([]);

    // Modal states
    const [createModalOpen, setCreateModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [selectedCourse, setSelectedCourse] = useState(null);

    // Form states
    const [formData, setFormData] = useState({
        name: "",
        code: "",
        description: "",
        credits: 3,
        semester: 1,
        teacher_id: "",
        department_id: ""
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            const [coursesRes, teachersRes, deptsRes] = await Promise.all([
                api.get("/courses"),
                api.get("/users?role=teacher"),
                api.get("/departments")
            ]);
            setCourses(coursesRes.data);
            setTeachers(teachersRes.data);
            setDepartments(deptsRes.data);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        // Play welcome sound on mount
        const timer = setTimeout(() => playSound("courseWelcome"), 500);
        return () => clearTimeout(timer);
    }, []);

    const filteredCourses = courses.filter((c) => {
        const matchesSearch =
            c.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.code?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.teacher?.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.department?.name?.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesSearch;
    });

    const handleCreate = async () => {
        try {
            await api.post("/courses", formData);
            playSound("courseCreate");
            party.confetti(document.body, { count: 60 });
            setCreateModalOpen(false);
            resetForm();
            fetchData();
        } catch (error) {
            console.error("Failed to create course", error);
        }
    };

    const handleEdit = async () => {
        try {
            await api.put(`/courses/${selectedCourse.id}`, formData);
            playSound("courseUpdate");
            party.confetti(document.body, { count: 40 });
            setEditModalOpen(false);
            setSelectedCourse(null);
            fetchData();
        } catch (error) {
            console.error("Failed to update course", error);
        }
    };

    const handleDelete = async () => {
        try {
            await api.delete(`/courses/${selectedCourse.id}`);
            playSound("courseDelete");
            setDeleteModalOpen(false);
            setSelectedCourse(null);
            fetchData();
        } catch (error) {
            console.error("Failed to delete course", error);
        }
    };

    const resetForm = () => {
        setFormData({
            name: "",
            code: "",
            description: "",
            credits: 3,
            semester: 1,
            teacher_id: "",
            department_id: ""
        });
    };

    const openEditModal = (course) => {
        setSelectedCourse(course);
        setFormData({
            name: course.name,
            code: course.code,
            description: course.description || "",
            credits: course.credits,
            semester: course.semester || 1,
            teacher_id: course.teacher?.id || "",
            department_id: course.department?.id || ""
        });
        setEditModalOpen(true);
    };

    const openDeleteModal = (course) => {
        setSelectedCourse(course);
        playSound("warning");
        setDeleteModalOpen(true);
    };

    const isAdmin = currentUser?.role === "admin";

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
                        Academic Catalog
                    </h1>
                    <p className="text-muted-foreground mt-2">
                        Manage global educational resources and Bachelor degrees
                    </p>
                </div>
                {isAdmin && (
                    <Button
                        size="lg"
                        className="gap-2"
                        onClick={() => { resetForm(); setCreateModalOpen(true); }}
                    >
                        <FiPlus className="h-5 w-5" />
                        Provision Course
                    </Button>
                )}
            </motion.div>

            {/* Filters Bar */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                    <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Search by code, title, professor, or department..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 h-12 text-base"
                    />
                </div>
                <div className="flex bg-muted/50 p-1 rounded-lg border">
                    <Button
                        variant={viewMode === "grid" ? "secondary" : "ghost"}
                        size="icon"
                        className="h-10 w-10"
                        onClick={() => setViewMode("grid")}
                    >
                        <FiGrid className="h-4 w-4" />
                    </Button>
                    <Button
                        variant={viewMode === "list" ? "secondary" : "ghost"}
                        size="icon"
                        className="h-10 w-10"
                        onClick={() => setViewMode("list")}
                    >
                        <FiList className="h-4 w-4" />
                    </Button>
                </div>
            </motion.div>

            {/* Content */}
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {[...Array(6)].map((_, i) => (
                            <Card key={i} className="animate-pulse">
                                <CardHeader><div className="h-6 w-3/4 bg-muted rounded" /></CardHeader>
                                <CardContent><div className="h-32 bg-muted rounded" /></CardContent>
                            </Card>
                        ))}
                    </motion.div>
                ) : filteredCourses.length > 0 ? (
                    viewMode === "grid" ? (
                        <motion.div
                            key="grid"
                            variants={staggerContainer}
                            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
                        >
                            {filteredCourses.map((course) => (
                                <motion.div key={course.id} variants={fadeInUp} whileHover={{ y: -4 }}>
                                    <Card className="h-full flex flex-col group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50">
                                        <CardHeader>
                                            <div className="flex justify-between items-start">
                                                <Badge variant="outline" className="font-mono text-xs">{course.code}</Badge>
                                                {isAdmin && (
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <FiMoreVertical />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem onClick={() => openEditModal(course)} className="gap-2">
                                                                <FiEdit2 className="h-4 w-4" /> Edit Module
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem onClick={() => openDeleteModal(course)} className="gap-2 text-destructive">
                                                                <FiTrash2 className="h-4 w-4" /> Decommission
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                )}
                                            </div>
                                            <CardTitle className="text-xl mt-2 line-clamp-1">{course.name}</CardTitle>
                                            <CardDescription className="text-primary/70 font-semibold">{course.department?.name || "Global Faculty"}</CardDescription>
                                        </CardHeader>
                                        <CardContent className="flex-1">
                                            <p className="text-sm text-muted-foreground line-clamp-2 h-10 mb-6">
                                                {course.description || "Course focus is on Bachelor Degree level comprehensive learning."}
                                            </p>
                                            <div className="flex items-center gap-3 mb-4">
                                                <Avatar className="h-8 w-8 border-2 border-primary/10">
                                                    <AvatarFallback className="bg-primary/5 text-primary text-[10px] font-bold">
                                                        {course.teacher?.full_name?.split(" ").map(n => n[0]).join("") || "PR"}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Chief Instructor</p>
                                                    <p className="text-sm font-semibold">{course.teacher?.full_name || "Unassigned"}</p>
                                                </div>
                                            </div>
                                        </CardContent>
                                        <CardFooter className="bg-muted/30 py-4 flex justify-between items-center">
                                            <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground">
                                                <span className="flex items-center gap-1.5"><FiClock className="text-primary" /> {course.credits} Credits</span>
                                                <span className="flex items-center gap-1.5"><FiUsers className="text-primary" /> {course.students_count || 0} enrolled</span>
                                            </div>
                                            <Button variant="ghost" size="sm" className="p-0 hover:bg-transparent hover:text-primary group/btn">
                                                Details <FiArrowRight className="ml-1 group-hover/btn:translate-x-1 transition-transform" />
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="list"
                            variants={staggerContainer}
                            className="space-y-4"
                        >
                            <Card>
                                <Table>
                                    <TableHeader>
                                        <TableRow className="hover:bg-transparent">
                                            <TableHead className="w-[120px]">Code</TableHead>
                                            <TableHead>Course Title</TableHead>
                                            <TableHead>Department</TableHead>
                                            <TableHead>Instructor</TableHead>
                                            <TableHead className="text-center">Credits</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredCourses.map((course) => (
                                            <TableRow key={course.id} className="group hover:bg-muted/50 transition-colors">
                                                <TableCell className="font-mono font-bold text-primary">{course.code}</TableCell>
                                                <TableCell className="font-semibold">{course.name}</TableCell>
                                                <TableCell>{course.department?.name || "Global"}</TableCell>
                                                <TableCell className="text-muted-foreground">{course.teacher?.full_name}</TableCell>
                                                <TableCell className="text-center font-bold">{course.credits}</TableCell>
                                                <TableCell className="text-right">
                                                    {isAdmin && (
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                                                                    <FiMoreVertical />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DropdownMenuItem onClick={() => openEditModal(course)} className="gap-2">
                                                                    <FiEdit2 className="h-4 w-4" /> Edit
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => openDeleteModal(course)} className="gap-2 text-destructive">
                                                                    <FiTrash2 className="h-4 w-4" /> Delete
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </Card>
                        </motion.div>
                    )
                ) : (
                    <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-20 text-center text-muted-foreground"
                    >
                        <FiBookOpen className="h-12 w-12 mx-auto mb-4 opacity-20" />
                        <p className="text-lg">No courses found matching your criteria.</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Create Modal */}
            <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
                <DialogContent className="sm:max-w-[550px]">
                    <DialogHeader>
                        <DialogTitle>Provision New Course Module</DialogTitle>
                        <DialogDescription>Add a new Bachelor degree course to the academic catalog.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-6 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Course Code</Label>
                                <div className="relative">
                                    <FiHash className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <Input
                                        className="pl-9"
                                        placeholder="BBA101"
                                        value={formData.code}
                                        onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Course Name</Label>
                                <Input
                                    placeholder="International Business"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label>Description</Label>
                            <textarea
                                className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                placeholder="Bachelor Degree course details..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Credits</Label>
                                <Input
                                    type="number"
                                    value={formData.credits}
                                    onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) })}
                                />
                            </div>
                            <div className="grid gap-2">
                                <Label>Semester</Label>
                                <Input
                                    type="number"
                                    value={formData.semester}
                                    onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Department</Label>
                                <Select value={formData.department_id} onValueChange={(v) => setFormData({ ...formData, department_id: v })}>
                                    <SelectTrigger><SelectValue placeholder="Select Dept" /></SelectTrigger>
                                    <SelectContent>
                                        {departments.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="grid gap-2">
                                <Label>Instructor</Label>
                                <Select value={formData.teacher_id} onValueChange={(v) => setFormData({ ...formData, teacher_id: v })}>
                                    <SelectTrigger><SelectValue placeholder="Select Teacher" /></SelectTrigger>
                                    <SelectContent>
                                        {teachers.map(t => <SelectItem key={t.id} value={t.id}>{t.full_name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setCreateModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleCreate}>Deploy Course</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Edit Modal (Similar to Create) */}
            <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
                <DialogContent className="sm:max-w-[550px]">
                    <DialogHeader>
                        <DialogTitle>Modify Course Details</DialogTitle>
                        <DialogDescription>Update high-level academic module configurations.</DialogDescription>
                    </DialogHeader>
                    {/* ... form content same as create ... */}
                    <div className="grid gap-6 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Course Code</Label>
                                <Input value={formData.code} onChange={(e) => setFormData({ ...formData, code: e.target.value })} />
                            </div>
                            <div className="grid gap-2">
                                <Label>Course Name</Label>
                                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                            </div>
                        </div>
                        <div className="grid gap-2">
                            <Label>Description</Label>
                            <textarea
                                className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="grid gap-2">
                                <Label>Credits</Label>
                                <Input type="number" value={formData.credits} onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) })} />
                            </div>
                            <div className="grid gap-2">
                                <Label>Department</Label>
                                <Select value={formData.department_id} onValueChange={(v) => setFormData({ ...formData, department_id: v })}>
                                    <SelectTrigger><SelectValue placeholder="Select Dept" /></SelectTrigger>
                                    <SelectContent>
                                        {departments.map(d => <SelectItem key={d.id} value={d.id}>{d.name}</SelectItem>)}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setEditModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleEdit}>Synchronize Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation */}
            <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Decommission Course</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to remove <strong>{selectedCourse?.name}</strong> from the catalog?
                        </DialogDescription>
                    </DialogHeader>
                    <div className="py-4 text-sm text-destructive font-semibold">
                        This action is irreversible and will remove all student enrollments.
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleDelete}>Confirm Decommission</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </motion.div>
    );
}


